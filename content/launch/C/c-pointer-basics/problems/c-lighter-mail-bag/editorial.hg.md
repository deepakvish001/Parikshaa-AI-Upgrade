## Samasya

**Kaunsa function us bag ki taraf ishara karta hai jisme agla parcel jaana hai?**

```text
Input   Output
5 2     5 6
3       6 6
4 1 6   12 6
```

Bags 5 aur 2 se shuru hote hain, isliye blue 4 leta hai aur 6 ho jaata hai. Phir red halka hai aur 1 lekar 6 ho jaata hai. Dono 6 hain, isliye 6 wala parcel red leta hai.

## Samasya samjho

- `&red` aur `&blue` `main` ke do variables ki jagah hain.
- Function inme se ek jagah return karta hai, number nahi.
- `main` return hue address se parcel jodta hai, isliye function khud kuch nahi badalta.

> **Note:** barabar weight par red bag jeetta hai.

## Hal tak pahuncho

### Example 1: ek parcel ke baad tie

Maan lo red 3 hai aur blue 8. `*blue < *red` false hai, isliye function `red` return karta hai, aur 5 ka parcel red ko 8 kar deta hai. Agle parcel ke liye dono 8 hain. Test phir false hai, to `red` hi return hota hai aur red badhta hai.

**Kyun ye example?** tie wahi case hai jahan `<` aur `<=` alag jawab dete hain.

### Brute force

`main` bags compare karke haath se jod sakta tha. Chhota weight return karne wala function bekaar hota: `main` ko pata nahi chalta ki wo kis bag ka hai, aur return hue number mein jodne se koi bag nahi badalta.

### Optimal

Pointer batata hai ki kaunsa variable matlab hai. Dono weights `*` se padho. Blue sach mein chhota ho to `blue` return karo, warna `red`. Phir `*lighterBag(&red, &blue) += w` chune hue variable ko hi badalta hai. Har parcel constant time leta hai. Caller ke variable ka address return karna safe hai, kyunki wo function ke baad bhi zinda rehta hai; function ke local variable ka address safe nahi hota.

## Code likho

Input padho, `lighterBag` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `<=` lagana, jisse tie wale parcel blue bag mein chale jaate hain.

**Jab caller ko chuna hua variable badalna ho, to pointer return karo.**
