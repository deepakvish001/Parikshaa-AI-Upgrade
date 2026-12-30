## Samasya

**Kisi bhi kram me aane wale pages aur messages se sahi rows banao, aur batao ki kaunse messages ab bhi chahiye.**

```text
Input     Output
16        copy not done
put 1 2   missing 5
put 2 1   switched
put 3 4   1=5 3=4
start
read 2
land 1
put 1 5
del 2
send 4
read 2
switch
land 2
switch
send 5
switch
show
```

Page key 2 laata hai, aur uska delete change 5 hai. Change 5 ke bina switch karte to cancel hui booking bachi rehti.

## Samasya samjho

- Page beete hue pal ki photo hai. Wo sirf padhne ke pal ke liye sach hai.
- Message late, dohra ya gum ho sakta hai. Uska number kabhi nahi badalta.
- Switch tab safe hai jab saare pages land ho chuke hon aur koi number missing na ho.

> **Note:** Switch tak sabko purana server hi jawab deta hai, isliye `missing` jawab me bas thoda samay lagta hai.

## Hal tak pahuncho

### Example 1: page se tez delete

Change 1 key 4 ko put karta hai. Move `start` 1 ke saath shuru hota hai. Page key 4 ke saath padha jaata hai, number 1. Phir change 2 key 4 ko delete karta hai, aur uska message pehle aata hai. Key 4 ko 2 se deleted likho. Ab page number 1 ke saath land hota hai. Wo 2 se chhota hai, isliye kuch nahi hota.

**Kyun ye example?** Delete ne koi nishaan na chhoda hota to page nayi row jaisa lagta, aur cancel hui booking phir zinda ho jaati.

### Brute force

Har aayi hui cheez dher me rakho aur usme har key ki sabse nayi khabar dhoondho. Sahi hai, par har baar poora dher padhna padta hai.

### Optimal

Ek table, key se number aur value tak, jisme delete bhi ek value hai. Pages, messages aur seedhe changes sabke liye ek hi niyam: bada number jeetta hai. Is niyam ko kram ya dohraav se fark nahi padta, isliye aur kuch sambhaalna nahi padta. Ek alag set me wo numbers hain jo messages laaye; `missing` `start + 1` se `last` tak chalta hai aur baaki batata hai.

## Code likho

Ek `NewServer` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per row or message; rows() sorts hai aur extra space O(keys + changes) hai.

Aam galti: Sirf aaye hue numbers ke beech ke gaps dekhna. Aakhri message gum ho to koi gap nahi hota, aur switch chupchaap ek booking kho deta hai.

**Har row apne change ka number saath rakhe, to aane ke kram se fark nahi padta.**
