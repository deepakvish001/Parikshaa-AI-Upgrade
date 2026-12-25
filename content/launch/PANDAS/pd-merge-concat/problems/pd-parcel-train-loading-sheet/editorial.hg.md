## Samasya

**Har city jiske parcels aur trains dono hain, wahan kitni parcel-train lines hain aur parcels ka asli weight kitna hai?**

```text
Input       Output
1           1
3 4         kota 2 2 4 12
11 kota 5
12 kota 7
13 puri 4
901 kota
902 kota
901 kota
903 agra
```

Kota ke do parcels hain aur dobara wali row hatane ke baad do trains, to wahan sheet par chaar lines hain. Parcels ka total weight 12 hai, chahe sheet har ek ko do baar dikhaye.

## Samasya samjho

- Key `city` dono tables mein repeat hoti hai, isliye join many to many hai.
- Dobara likhi train row ek hi stop hai.
- `weight` parcel ka hota hai, sheet ki line ka nahi.

> **Note:** joined table par `weight` ka sum trains ki ginti jitna guna bada aata hai.

## Hal tak pahuncho

### Example 1: do parcels, teen trains

Agra ke do parcels lo, weight 2 aur 6, aur wahan teen trains. Join se 2 x 3 = 6 lines banti hain. Un lines ka weight jodo to 24 aata hai, par wait sirf 8 kilo kar rahe hain. Isliye weight 8 parcel table se lete hain aur 6 lines product se.

**Kyun ye example?** jo join lines ginne ke liye sahi hai wahi weight jodne ke liye galat hai.

### Brute force

Har city ke liye saare parcels aur trains scan karo aur train numbers ek set mein daalo. Ye sahi hai, par har city ke liye dono poori tables padhta hai, jo zyada cities mein slow hai.

### Optimal

Dobara wali train rows hatao. Parcels ko city se group karke count aur weight nikalo, aur trains ko city se group karke trains ki ginti. Ab dono mein har city ki ek row hai, to inner join one to one hai aur jo city kisi ek taraf nahi wo hat jaati hai. `lines` ke liye counts ko multiply karo, phir `lines` descending aur `city` ascending sort karo.

## Code likho

Input padho, `loading_sheet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((p + r) log(p + r)) hai aur extra space O(p + r) hai.

Aam galti: pehle merge karna aur baad mein sum karna; `merge` mein `validate="many_to_one"` bata deta hai jab rows multiply hone wali hon.

**Merge ke baad sum karne se pehle poochho ki har value ab kitni baar dikh rahi hai.**
