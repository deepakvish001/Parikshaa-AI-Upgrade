## Samasya

**Photo ko tay kram mein rows bani hui tiles mein kaato, aur aisi rows ko wapas photo mein jodo.**

```text
Input                        Output
2                            1 2 3 7 8 9
cut 2 6 1 2 3                4 5 6 10 11 12
1 2 3 4 5 6 7 8 9 10 11 12   1 3
join 4 2 1 2 1               2 4
1 2 3 4 5 6 7 8              5 7
                             6 8
```

Baayein wali tile dono pixel rows ke columns 1 se 3 leti hai, isliye uska token 1 2 3 aur phir 7 8 9 hai; baaki daayein wali tile ka hai.

## Samasya samjho

- Token mein poore pixels hote hain: ek pixel ke channels hamesha padosi rehte hain.
- `N` tiles ginta hai aur `L` ek tile ke numbers, isliye `N · L = H · W · C`.
- Jodna theek ulta kaam hai: jo kaata use jodo to wahi photo milti hai.

> **Note:** Vision transformer isi step se shuru hota hai. 224 by 224 ki photo 16 by 16 ki tiles se 768 numbers wale 196 tokens ban jaati hai.

## Hal tak pahuncho

### Example 1: do tiles ki ek patti

Photo ki rows 1 2 3 4 aur 5 6 7 8 hain, aur tiles 2 by 2 hain. Paanch axes hain: tile row 1, andar ki row 2, tile column 2, andar ka column 2, channel 1. Baayein wali tile pehli pixel row se 1 2 aur doosri se 5 6 padhti hai. Daayein wali 3 4 aur 7 8 padhti hai. Tokens hain 1 2 5 6 aur 3 4 7 8.

**Kyun ye example?** Sirf reshape karne par pehla token 1 2 3 4 banta, jo pixel row ka tukda hai, tile nahi.

### Brute force

Tiles, rows, columns aur channels par nested loops se numbers ek ek karke copy karo. Jawab sahi hai, par Python mein har number ek loop step leta hai.

### Optimal

Memory mein photo is kram mein rakhi hai: tile row, andar ki row, tile column, andar ka column, channel. Reshape in paanchon ko kuch hilaye bina apna axis de deta hai. Token ko andar ki row se pehle tile column chahiye, isliye in do axes ki adla badli karo aur aakhri teen ko bichha do. Jodte waqt tokens mein grid ke axes pehle se aage hain; wahi adla badli unhe photo ke kram mein le aati hai.

## Code likho

Input padho, `cut_tiles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(H W C) hai aur extra space O(H W C) hai.

Aam galti: Sirf reshape bulana. Shape sahi aata hai, isliye koi error nahi dikhta, par numbers galat jagah se aate hain.

**Reshape axes ko naam deta hai, transpose unhe hilata hai, aur uske baad hi bichhao.**
