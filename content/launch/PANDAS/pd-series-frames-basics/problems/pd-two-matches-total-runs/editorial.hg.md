## Samasya

**Do score sheets mein alag log hain, to har poochhe gaye player ka total kya hai?**

```text
Input       Output
1           52 35
2 2 2
asha 30
ravi 12
asha 5
ravi 40
ravi asha
```

Dono matches mein Asha aur Ravi hain. Ravi ke 12 aur 40, Asha ke 30 aur 5, aur Ravi pehle poochha gaya hai.

## Samasya samjho

- Sheet par naam kis number par hai, isse fark nahi padta; sirf naam matter karta hai.
- Total 0 wala player us naam se alag hai jo kisi sheet par nahi, use `-1` milta hai.

> **Note:** totals integers hone chahiye, jabki khaali jagah bharne se column float ban sakta hai.

## Hal tak pahuncho

### Example 1: ek match se gayab player

Maan lo match 1 `dev 4, sara 9` hai aur match 2 `sara 1, neel 6`. Fill value 0 ke saath jodne par dev 4, sara 10, neel 6 aata hai. `neel, sara, om` poochhne par reindex 6, 10 aur -1 deta hai.

**Kyun ye example?** isme ek sheet wala, dono sheet wala aur kisi sheet par na hone wala, teeno hain.

### Brute force

Har poochhe gaye naam ke liye dono sheets par chalo, matching runs jodo, aur yaad rakho ki kuch mila ya nahi. Chhoti sheets par theek hai, par har naam ke liye saari rows dobara padhta hai.

### Optimal

Naam wale index ka `Series` values ko label se milata hai. `first.add(second, fill_value=0)` jodta hai aur jis side value nahi use 0 maanta hai. Phir `reindex(asked, fill_value=-1)` poochhe gaye naam unke order mein uthata hai aur anjaan naam mark karta hai. Aakhir mein `astype("int64")` wo `.0` hata deta hai jo khaali jagah se aaya tha.

## Code likho

Input padho, `totals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(a + b + k) hai aur extra space O(a + b) hai.

Aam galti: `first + second` likhna, jisse har ek-match wala player `NaN` ban jaata hai.

**Series label se milti hain, isliye tay karo ki gayab label ka matlab kya hai.**
