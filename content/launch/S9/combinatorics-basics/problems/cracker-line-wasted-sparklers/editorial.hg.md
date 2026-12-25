## Samasya

**Unknown packets me theek `r` bomb rakh kar banne wali har line ka waste jodo.**

```text
Input   Output
4 1     7
1??0
```

2 unknown packets hain aur 1 bomb hai, to 2 lines banti hain: 1100 jiska waste 4 hai aur 1010 jiska waste 3 hai. Jod 7 hai.

## Samasya samjho

- Har `?` ek unknown packet hai; chunaav batata hai ki unme se kaunse `r` bomb hain.
- Waste jodon ko ginta hai, jisme bomb left me hota hai.
- Chunaav bahut zyada hote hain, isliye sirf remainder print hota hai.

> **Note:** `?` packets independent nahi hain: unme se theek `r` bomb hain.

## Hal tak pahuncho

### Example 1: ek pakka bomb aur do unknown

Line `1??` lo jisme unknowns me 1 bomb hai. Lines 110 aur 101 banti hain. 110 me dono bomb phuljhadi se pehle hain, waste 2. 101 me sirf pehla, waste 1. Jod 3.

**Kyun ye example?** Isme pakke bomb ke saath unknown phuljhadi bhi hai aur do unknown ka joda bhi.

### Brute force

Har chunaav banao aur har line ke jode gino. Hazaaron unknown packets ho to chunaavon ki ginti me sainkdon digits hote hain.

### Optimal

Lines se nahi, jodon se gino. Jodi `i < j` me `i` bomb aur `j` phuljhadi hona chahiye. Maano `q` `?` ki ginti hai. Dono pakke: saare `C(q, r)` chunaav. Sirf `i` unknown: `C(q-1, r-1)`. Sirf `j` unknown: `C(q-1, r)`. Dono unknown: `C(q-2, r-1)`. Left se right chalo, ab tak ke pakke bomb aur unknown gino, aur har `0` ya `?` apne saare jode ek saath jod deta hai.

## Code likho

Input padho, `totalWaste` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cracker-line-wasted-sparklers-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: left wale unknown aur right wale unknown ke liye ek hi coefficient lagana.

**Bahut saare cases par jod aksar aise aasaan hota hai: har jodi kitne cases me aati hai.**
