## Samasya

**Har word ko baayein se daayein sabse lambe fit hone wale stamps mein kaato, ya poore word ko ek unknown id do.**

```text
Input                            Output
1                                2 3 4
6 4 10                           1 0
dak ##ghar ##gh dakgh ##ar ##i   1 6
dakghar dak ghar dakiar          3 0 5 4
```

`dakgh` `dak` se lamba hai, isliye pehle wahi lagta hai aur `##ar` word poora karta hai. `ghar` ka shuru wala stamp nahi hai, isliye wo unknown hai.

## Samasya samjho

- Pehle stamp par mark nahi hota; baad wale har stamp par `##` hota hai.
- Atka hua word apne saare stamps kho deta hai, sirf aakhri hissa nahi.
- Theek `limit` letters wala word phir bhi try hota hai.

> **Note:** Ye WordPiece ka rule hai jo BERT use karta hai. Tez aur simple hai, par ek ajeeb letter poora word model se chhupa deta hai; byte ids mein aisa nahi hota.

## Hal tak pahuncho

### Example 1: darwaaze ki plate

Stamps `ga`, `gali`, `##li`, `##n`, `##1` aur word `galin1` lo. Jagah 0 par tukda chhota hota jaata hai jab tak `gali` fit na ho. Jagah 4 par `##n1` dabbe mein nahi hai par `##n` hai. Jagah 5 par `##1` fit hota hai. Ids hain 1, 3, 4.

**Kyun ye example?** Isme ek shuru wala stamp, do andar wale stamps aur ek tukda hai jise ek baar chhota karna padta hai.

### Brute force

Har jagah saare `v` stamps ko aage ke letters se milao. 5000 stamps aur 100,000 letters par ye 500 million comparisons hain.

### Optimal

Stamps ko dictionary mein rakho. Tukda ek string hai, isliye ek baar dekhne se pata chalta hai ki wo stamp hai ya nahi. Dabbe ke sabse lambe stamp ke size se shuru karo, bache hue poore word se nahi: 5000 letters ke word mein isse lagbhag saara dekhna bach jaata hai. Jo tukda pehle mile wahi sabse lamba hai, use lo aur aage badho.

## Code likho

Input padho, `stamp_words` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(letters · 20) hai aur extra space O(v + ids) hai.

Aam galti: Pehle lage stamps ke baad unknown id jod dena. Tab model aadha word padhega jise rule chhod chuka hai.

**Sabse lamba pehle, peeche kabhi nahi, aur word ke liye sab ya kuch nahi.**
