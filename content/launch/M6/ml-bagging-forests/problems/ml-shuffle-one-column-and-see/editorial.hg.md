## Samasya

**Batao ki ek column ko kheton ke beech milane aur baaki ko waise hi rakhne par forest ka mean squared error kitna badhta hai.**

```text
Input         Output
1             50.00000000 0.00000000
4 2 1 1
2 7
4 1
6 3
9 8
10 10 20 20
2 1 0 3
3
0 -1 -1
5 0 0
1 -1 -1
2 -1 -1
0 10 20
```

Column 0 sab kuch tay karta hai, isliye do mili rows, har ek 100 ka nuksaan deti hai, aur mean 50 hai; column 1 use hi nahi hota, isliye uska nuksaan kuch nahi.

## Samasya samjho

- Row `i` apni value row `perms[r][i]` se leti hai, ulta nahi.
- Error forest ki mean prediction ka hai, trees ke apne errors ka mean nahi.
- 0 se kam worth ka matlab hai ki mila column kismat se behtar nikla; ye bhi sahi jawab hai.

> **Note:** Do columns ek hi baat batate hon to dono bekaar lag sakte hain, kyunki ek milane par bhi forest doosra padh leta hai.

## Hal tak pahuncho

### Example 1: teen khet, ek column

Baarish 1, 5, 9 hai aur ek tree baarish 4 tak 10 bolta hai, warna 30. Yields 10, 30, 30 hain, isliye saaf error 0 hai. Kram 2, 0, 1 se khet 9, 1, 5 padhte hain: guesses 30, 10, 30. Do 20 se galat hain, isliye error 800/3 hai, aur wahi worth hai.

**Kyun ye example?** Ye kram teen ka chakkar hai, adla-badli nahi, isliye ise ulta padhne par doosri values aati hain.

### Brute force

Har mili row banao aur use har tree mein akele chalao. 3000 rows, 8 columns, 5 kram aur 15 trees par ye trees mein lagbhag 13 million steps hain.

### Optimal

Saaf error ek baar chahiye. Table ki ek copy rakho. Ek column aur ek kram ke liye `X[order, j]` hi mila column hai; use copy mein likho aur saari rows ek saath predict karo. Aakhri kram ke baad saaf column wapas rakho. Badhat jodo aur kram ki ginti se bhaag do.

## Code likho

Input padho, `column_worth` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d · R · B · n · depth) hai aur extra space O(n · d) hai.

Aam galti: Column wapas rakhna bhool jaana. Phir har agla column pichhle columns ka nuksaan bhi dhota hai.

**Ek baar mein ek hi cheez bigaado, error ki badhat hi uski worth hai.**
