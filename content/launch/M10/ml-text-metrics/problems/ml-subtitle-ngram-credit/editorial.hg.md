## Samasya

**Poori film ke subtitles ko un tukdon se score do jo logon ke version se milte hain, aur bahut chhota hone par penalty lagao.**

```text
Input                      Output
1                          0.833333 0.750000 0.846482 0.669203
2 2
2
4 my my boat sings
3 my boat sings
5 the boat of mine sings
1
2 row home
4 we row home now
```

Hisse 5/6 aur 3/4 hain, aur candidates mein 7 ke muqable 6 words hain. Isliye score 0.846482 guna (5/6 guna 3/4) ka root hai, yaani 0.669203.

## Samasya samjho

- Ek tukde ka credit ek hi reference se seemit hai, jo us tukde ke liye sabse achha ho.
- Credits aur totals divide se pehle saari lines par jude jaate hain.
- Length penalty bhi poori film dekhti hai, har line alag nahi.

> **Note:** Kisi bhi ek lambai ka match na mile to score zero ho jaata hai, isliye ek chhoti line ke baare mein ye kam batata hai. Isi wajah se ye poore set ke liye bana hai.

## Hal tak pahuncho

### Example 1: ek lori

Candidate `sleep sleep baby`, reference `sleep baby sleep now`, top 2. Akele words: 3 mein se 3. Jodiyan: `sleep sleep` ko 0, `sleep baby` ko 1, yaani 1/2. Lambai: exp(1 - 4/3) = 0.717. Score: 0.717 guna 0.5 ka root, lagbhag 0.507.

**Kyun ye example?** Saare words sahi hain, isliye galti sirf jodiyan aur lambai hi dikha sakti hain.

### Brute force

Har tukde ko saare texts mein phir se chalkar gino. Ek line mein 20,000 words hon to ye karodon comparisons hain.

### Optimal

Har text ki ek dictionary uske saare tukde ek hi baar mein gin leti hai. References ko badi ginti lekar jodo, usmein aur candidate ki ginti mein se chhoti lo, aur jodo. Film ko bas chaar tarah ke jod chahiye: credits, totals, c aur r.

## Code likho

Input padho, `subtitle_score` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(top · total words) hai aur extra space O(top · words of a line) hai.

Aam galti: Har line ka alag score nikalkar mean lena. Kai chhoti lines mein lamba tukda hota hi nahi, to unka score zero ho jaata.

**Credit ko seemit karo, poore set par jodo, aur tabhi divide karo.**
