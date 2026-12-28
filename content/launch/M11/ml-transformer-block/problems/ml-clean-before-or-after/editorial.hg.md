## Samasya

**Table ko usi block se kai baar guzaaro, ek baar har jod ke baad safai karke aur ek baar sirf har kadam ke input ki safai karke.**

```text
Input                    Output
1                        -1.000000 1.000000
2 2 2 1 0.000000000001   1.000000 -1.000000
1 3                      1.000000 5.000000
4 0                      6.000000 -1.000000
0.5 0.5
0 1
1 0
0 1
1 0
0 2
1 1
1 1
0 0
0 0
```

After kram -1 aur 1 wali rows deta hai. Before kram 1, 5 aur 6, -1 deta hai: shuru ke numbers, jinmein chhote notes jude hain.

## Samasya samjho

- `M` left mein hai kyunki wo rows ko milata hai; `W1` right mein hai kyunki wo row ke andar kaam karta hai.
- Mean aur variance ek shabd ke hote hain, poori table ke kabhi nahi.
- `gain` aur `shift` ki row 0 dono kram mein mix wale kadam ke norm ki hai.

> **Note:** Post-norm mein har number baar baar naye scale par aata hai. Pre-norm mein table gehraai ke saath badhti reh sakti hai, isiliye aise models ke ant mein ek aakhri norm hota hai.

## Hal tak pahuncho

### Example 1: ek row haath se

Row 2, 4, 6 ka mean 4 hai aur variance (4 + 0 + 4) / 3 = 2.6667. Bahut chhote eps ke saath root 1.6330 hai, aur saaf row -1.2247, 0, 1.2247 hai.

**Kyun ye example?** 3 ki jagah 2 se divide karte to -1, 0, 1 milta, isliye is row se dikhta hai ki kaunsa variance chahiye.

### Brute force

Chakkar, shabd aur numbers par loops. 100 numbers wale 200 shabd aur 12 chakkar par ye das karod se zyada products hain.

### Optimal

Ek norm likho jo aakhri axis par chale aur us axis ko bacha kar rakhe, to saari rows ek saath saaf hoti hain. Mix aur think matrix products hain. Phir dono kram do do lines ke hain, aur sirf norm ki jagah badalti hai.

## Code likho

Input padho, `two_orders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(times · T d (T + h)) hai aur extra space O(T (d + h)) hai.

Aam galti: Pre-norm ke liye pehle x = N(x) aur phir x = x + f(x) likhna. Tab wo raasta bhi saaf ho jaata hai jise bina chhue rehna tha.

**After: jod saaf karo. Before: input saaf karo, jod ko rehne do.**
