## Samasya

**Saari saris ko gole me aise rakho ki har ek apne daayein padosi se jeeti ho, ya batao ye impossible hai.**

```text
Input     Output
7         1 2 3 4 5 6 7
0111000
0011100
0001110
0000111
1000011
1100001
1110000
```

Sample 1 me 7 saris me se har ek gole me agli teen se jeeti, to ring hota hai. Program sari 1 se shuru karta hai aur baaki ko ek-ek karke leta hai, pehli do ko jodi me.

## Samasya samjho

- `beat[i][j]` `1` hai jab sari `i`, sari `j` se jeeti.
- Har jodi ka ek winner hai.
- Ring me har sari ek baar aaye aur gola band ho.

> **Note:** Agar koi group bahar ki har sari se jeeta ho, to ring us group me wapas kabhi nahi aa sakta, to jawab -1 hai.

## Hal tak pahuncho

### Example 1: teen ka chakkar aur chauthi sari

Maano 1, 2 se jeeti, 2, 3 se, aur 3, 1 se. Sari 4, 1 se haari aur 2 aur 3 se jeeti. Wo ring se jeeti bhi hai aur haari bhi, to aise padosi dhoondo jahan baayein wali 4 se jeeti ho aur 4 daayein wali se: 1 phir 4 phir 2. Ring 1 4 2 3 hai.

**Kyun ye example?** Ye seedha insertion dikhata hai, jo tab chalta hai jab sari ki ring ke khilaf jeet aur haar dono ho.

### Brute force

Saris ka har order try karo aur check karo. Wo (n − 1)! order hain.

### Optimal

Ek ring rakho. Bahar ki koi sari ring me kisi se jeeti aur kisi se haari ho, to ring me kahin use harane wali ke turant baad wo sari hai jise usne haraya, wahin daal do. Warna har bahar wali sari ya to poore ring se jeeti hai ya poore se haari. Koi haarne wali kisi jeetne wali se jeeti ho to haarne wali phir jeetne wali ko ring ke do padosiyon ke beech rakho: ring haarne wali se jeetta hai, haarne wali jeetne wali se, aur jeetne wali ring se. Aisi jodi na ho to jeetne walon ko bahar se koi kabhi nahi harata, ya haarne wale kisi ko bahar nahi harate, to ring nahi. Har kadam ring badhata hai.

## Code likho

Input padho, `winningRing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sari-vote-ring-each-beats-the-run]]

Time complexity O(n^3) worst, O(n^2) typical hai aur extra space O(n) hai.

Aam galti: jab koi akeli sari na lage tabhi -1 de dena. Jodi wala case ab bhi ho sakta hai.

**Tournament me cycle hamesha badh sakta hai, jab tak saris upar aur neeche wale group me na bat jaayein.**
