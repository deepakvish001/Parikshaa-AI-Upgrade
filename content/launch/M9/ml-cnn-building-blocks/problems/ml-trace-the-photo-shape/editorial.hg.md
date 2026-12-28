## Samasya

**Layers mein shape ke peeche chalo aur pehli layer batao jiski zaroorat poori nahi hoti.**

```text
Input            Output
2                8 32 40
3 32 40 5        8 16 20
conv 3 8 5 1 2   4 7 9
pool 2 2         252
conv 8 4 3 2 0   10
flatten          all layers work
dense 252 10     6 7 7
3 9 9 3          6 3 3
conv 3 6 3 1 0   layer 3 cannot work
pool 2 2
conv 3 8 3 1 1
```

Case 1 mein har zaroorat poori hai. Case 2 mein pehli layer 6 channels banati hai, pool unhe rakhta hai, aur agla convolution 3 ke liye likha gaya tha.

## Samasya samjho

- Channels sirf `conv` mein badalte hain; pool unhe kabhi nahi chhoota.
- `dense` rows aur columns nahi dekhta, use ek seedhi list chahiye.
- Jo layer nahi chalti uske baad ka shape kabhi print nahi hota.

> **Note:** Asli frameworks bhi yahi galtiyan batate hain, bas der se aur lambe messages ke saath. Unmein se zyadatar kisi aur photo size ke liye bani dense layer hoti hain.

## Hal tak pahuncho

### Example 1: ek chhoti list

Shape (3, 11, 11) lo. `pool 3 2` se (11 − 3) // 2 + 1 = 5, yaani (3, 5, 5). `flatten` se 75. Uske baad `dense 48 4` ko 48 numbers chahiye, isliye layer 3 kaam nahi kar sakti.

**Kyun ye example?** 48 us photo ke liye sahi hota jiski side 9 hai, jo pool ke baad 4 by 4 banti hai. Yahi aam galti hai.

### Brute force

Window ko har side par chalao aur jagah gino. Ye sahi hai, aur rule ki achhi jaanch hai, par rule ko sirf ek division chahiye.

### Optimal

Abhi ka shape ek tuple mein rakho. Uski lambai batati hai ki wo photo hai ya list. Har layer par pehle jaancho, phir hisaab karo. Window ki jaanch division se pehle aati hai, aur zaroorat poori na hote hi function return kar deta hai.

## Code likho

Input padho, `trace_shapes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: Pehle divide karke result 0 dhoondhna. Python mein (5 − 6) // 2 + 1 to 0 hai, par jo language zero ki taraf round karti hai usme ye 1 hai, aur galti chhoot jaati hai.

**Layer kya deti hai ye poochne se pehle poocho ki use kya chahiye.**
