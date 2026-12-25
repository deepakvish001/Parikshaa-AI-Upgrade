## Samasya

**Purane codes rename hone ke baad har bag mein kitne parcels jaate hain?**

```text
Input            Output
1                2 2 1
1
RL RG
2
RG city
SP air
2
city air
5
RL SP RG ZZ SP
```

Sample 1 mein code RL ka naam RG ho jaata hai. Dono RG parcels city mein, dono SP parcels air mein jaate hain, aur ZZ list mein nahi hai, isliye held hai.

## Samasya samjho

- Rename ek hi baar hota hai aur poora code match hona chahiye.
- Sorting list mein code na ho to parcel held hai.
- Har bag print hota hai, khali bhi, diye hue order mein.

> **Note:** Do lookups ek jaise dikhte hain par anjaan values ke saath alag chalte hain.

## Hal tak pahuncho

### Example 1: renamed codes aur ek khali bag

AX ko BY rename karo. Bags red phir blue hain, aur list mein sirf BY hai, blue ke liye. Parcels AX, BY, CZ se red 0, blue 2, held 1 milta hai.

**Kyun ye example?** Isme teen parcels mein hi khali bag, renamed code aur anjaan code aa jaate hain.

### Brute force

Har parcel ke liye renames aur phir sorting list scan karo. Chalta hai, par har parcel par wahi scan dohraya jaata hai.

### Optimal

Rename dict ke saath replace lagao: anjaan codes waise hi rehte hain, aur saare pairs ek saath lagte hain. Sorting dict ke saath map lagao: anjaan code missing ban jaata hai, yahi held parcel hai. value_counts se gino, phir bag list se reindex karo, fill_value 0 ke saath.

## Code likho

Input padho, `bag_counts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + r + m + b) per case hai aur extra space O(n) hai.

Aam galti: Rename ke liye map lagane se har wo code mit jaata hai jo rename nahi hua.

**replace anjaan ko rakhta hai, map unhe chhod deta hai.**
