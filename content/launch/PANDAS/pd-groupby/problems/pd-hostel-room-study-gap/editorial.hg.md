## Samasya

**Har row ko us number se kaise compare karein jo uske poore room ka hai?**

```text
Input        Output
1            asha 0 YES
4            binu 0 NO
asha 12 8    chand 6 NO
binu 7 5     dev 0 NO
chand 12 2
dev 7 5
```

Room 12 mein asha ke 8 hours aur chand ke 2 hain. Best 8 hai aur average 5, isliye asha ka gap 0 hai aur wo upar hai, jabki chand 6 peeche hai. Room 7 ke dono students barabar hain, isliye dono ka gap 0 hai aur koi average se upar nahi.

## Samasya samjho

- Jawab mein har student ki ek line hai, har room ki nahi.
- Input ka order wahi rehna chahiye, chahe rooms mile jule hon.

> **Note:** "above" strict hai, isliye average par baithe student ko `NO` milta hai.

## Hal tak pahuncho

### Example 1: mili juli room list

Rows lo `(room 2, 4)`, `(room 1, 9)`, `(room 2, 10)`. Room 2 ka maximum 10 aur mean 7 hai. Room 1 ka maximum 9 aur mean 9. Rows par likhne par maximum 10, 9, 10 bante hain, to gaps 6, 0, 0. Means 7, 9, 7 hain, isliye sirf aakhri row upar hai.

**Kyun ye example?** room 2 ki do rows paas paas nahi hain, phir bhi har ek ko apne room ke hi numbers milte hain.

### Brute force

Har row ke liye saari rows dekho, same room wali rakho, aur unka maximum aur sum nikalo. Ye karib `n * n` steps hain, limit par 9 million, aur haath se likhe kaafi loops.

### Optimal

`agg("max")` jaisa aggregation har room ko ek value bana deta hai, jiska index room number hota hai. Phir usse rows ke saath jodna padta. `transform` dono kaam ek saath karta hai: group ki value nikalta hai aur usse group ki har row par dohrata hai, original index ke saath. Isliye `hours.transform("max") - df["hours"]` row by row ghatata hai, aur `transform("mean")` se comparison bhi waise hi hota hai.

## Code likho

Input padho, `study_gap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `df.groupby("room")["hours"].max()` ko seedha column se ghata dena; uska index room number hai, to pandas galat rows milata hai aur missing values deta hai.

**Har group ki ek row chahiye to `agg`, har row ki ek value chahiye to `transform`.**
