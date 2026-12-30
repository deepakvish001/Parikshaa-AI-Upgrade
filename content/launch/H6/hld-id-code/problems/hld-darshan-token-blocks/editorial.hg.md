## Samasya

**Har visitor ko naya token number do, shared store ko kam se kam call karke, aur bijli jaane ya race hone par bhi sahi raho.**

```text
Input     Output
9         A 1
4 10      B 5
take A    A 2
take B    A 9
take A    A 10
crash A   A none
take A    B 6
take A    saved 10
take A
take B
```

A ke crash me 3 aur 4 hamesha ke liye kho jaate hain. Koi nahi jaan sakta ki wo diye gaye the ya nahi, isliye nayi A ko sabse bade reserved token ke baad se shuru karna hai.

## Samasya samjho

- `size` ke block hon to `size` me se sirf ek token ko store chahiye. Store dheema ho tab bhi desk chalti rehti hai.
- Token numbers samay ke kram me nahi hote: A ke 10 dene ke baad B 6 deti hai.
- Bade block yaani kam calls, par crash me zyada tokens ka nuksaan.

> **Note:** `None` desk ki galti nahi hai. Doosri desks ke haath me tokens ab bhi ho sakte hain.

## Hal tak pahuncho

### Example 1: ek race jo ek baar haari

`size` 2, `limit` 9 lo, aur store me 4. Desk 4 padhti hai aur 5 aur 6 chahti hai. Website pehle 3 tokens reserve kar leti hai, isliye store me 7 hai aur `swap(4, 6)` `False` kehta hai. Desk 7 padhti hai, 9 save karti hai aur 8 deti hai.

**Kyun ye example?** `False` ke baad 4 se nikla hua sab kuch bekaar tha, block ki shuruaat bhi.

### Brute force

Har haath ke saare tokens ki list rakho. Numbers wahi hain, par har block `size` kadam aur utni hi memory leta hai.

### Optimal

Aakhri diya hua token aur block ka ant yaad rakho. Dono barabar hon to loop: read, limit par ruko, naya ant nikaalo, `swap`. Sirf `True` se block desk ka hota hai. Save se pehle bijli gayi to kuch nahi badla; baad me gayi to gap rehta hai.

## Code likho

Ek `TokenDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per token, and one round for each lost race hai aur extra space O(1) for each desk hai.

Aam galti: Pehle token dena aur baad me save karna. Tez lagta hai, par beech me bijli gayi to agli desk wahi number deti hai, aur ek hi token lekar do parivaar line me khade hote hain.

**Pehle reserve, phir istemaal: gap me ek number jaata hai, dobara number dene me bharosa.**
