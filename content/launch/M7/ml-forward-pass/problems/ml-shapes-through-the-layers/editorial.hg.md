## Samasya

**Data ke shape ko layers ke saath saath dekho aur wo pehli layer batao jo use le nahi sakti.**

```text
Input   Output
2       5 4 5
4 3 2   2 4 2
3 5     0
5 2     4 2 4
2 6 3   2
6 4
3 4
4 1
```

Case 1 mein 3 columns ko 3 rows wala `W` milta hai aur wo 5 ban jaate hain, phir 5 se 2. Case 2 mein layer 2 ko 3 columns chahiye aur 4 milte hain.

## Samasya samjho

- `n` examples ki ginti hai. Koi layer ise nahi badalti.
- `W` ki rows andar aane wale numbers ki hain, uske columns neurons ke.
- Bias mein har neuron ka ek number hai, isliye uski length `W` ke columns jitni hai.

> **Note:** Pehle network ki zyada tar galtiyan shape ki hoti hain. Program chalane se pehle har shape bata paao to wo jaldi pakdi jaati hain.

## Hal tak pahuncho

### Example 1: teen layers ki chhoti chain

`n = 2`, `d = 5`, shapes `(5, 3)`, `(3, 3)`, `(4, 1)`. Andar aane wale columns: 5. Layer 1 fit hai aur 3 nikalte hain. Layer 2 fit hai aur phir 3 nikalte hain. Layer 3 ko 4 chahiye par 3 milte hain: jawab 3 hai, do triples `(3, 2, 3)` ke baad.

**Kyun ye example?** Jo layer columns ki ginti same rakhti hai wahan lagta hai kuch hua hi nahi, phir bhi agli jaanch usi ke output se hoti hai.

### Brute force

Zeros se bhari asli tables banao aur multiply karo. Chhote size par chalta hai, par dus lakh rows aur columns ki tables kisi bhi computer ki memory se bahut badi hongi.

### Optimal

Multiply hone ke liye sirf ek cheez milni chahiye: andar aane wale columns aur `W` ki rows. Isliye bas wahi ek number rakho. `d` se shuru karo. Har layer par milao, triple likho, aur number ko `W` ke columns se badal do. Jo pehli layer na mile wahin baat khatam.

## Code likho

Input padho, `layer_shapes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L) hai aur extra space O(L) hai.

Aam galti: Har layer ko `d` se milana, jo pehle input ka size hai. Wo input sirf layer 1 dekhti hai; baad ki har layer apne se pehli layer ka output dekhti hai.

**Ek layer se nikle columns hi agli layer ke andar aane wale columns hain.**
