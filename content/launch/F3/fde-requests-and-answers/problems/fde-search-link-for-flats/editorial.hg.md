## Samasya

**Aisa link banao jismein builder ke server ko theek wahi hisse, naam aur values milein jo tumhara matlab tha.**

```text
Input
1
{"base": "https://sales.builder.example/api", "path": ["projects", "GRN-4", "flats"], "params": [["area", "Bandra&Khar"], ["bhk", [2, 3]], ["facing", null], ["max", 9000000]]}

Output
{"link": "https://sales.builder.example/api/projects/GRN-4/flats?area=Bandra%26Khar&bhk=2&bhk=3&max=9000000"}
```

Ilaake ka `&` `%26` likha gaya, isliye server ko chaar values dikhti hain, koi tooti hui paanchvi nahi.

## Samasya samjho

- `/`, `?`, `&` aur `=` ka link mein ek kaam hai. Value ke andar wo bas ek character hai, aur encoding yahi batati hai.
- `None` matlab "poocha hi nahi", jabki `0` aur `false` sawaal hain.
- `%20` link mein har jagah space hai; `+` sirf form data mein.

> **Note:** Roz ke kaam mein ye client library karti hai. Phir bhi tumhe pata hona chahiye ki wo space kaise likhti hai aur list ka kya karti hai.

## Hal tak pahuncho

### Example 1: do tower aur ek view

Path `["Lake View"]`, params `tower = ["A/1", "B"]` aur `parking = 0`. Tukde hain `Lake%20View`, `tower=A%2F1`, `tower=B` aur `parking=0`. Jodkar: `/Lake%20View?tower=A%2F1&tower=B&parking=0`.

**Kyun ye example?** Ismein path mein space hai, value mein slash, ek list aur ek zero.

### Brute force

Jo characters rahte hain unki apni list rakho aur baaki har byte ke do hex digits likho. Ye sahi hai, par ye code standard library mein pehle se hai.

### Optimal

Ek chhota helper banao jo kisi bhi value ko texts ki list bana de. Har tukda `safe=""` ke saath quote karo aur pairs jama karo. Ant mein jodo, aur `?` tabhi lagao jab koi pair ho.

## Code likho

Input padho, `search_link` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Pehle jodna aur phir poore link ko encode karna. Tab asli `&` bhi encode ho jaate hain, ya naam ke andar wale reh jaate hain.

**Tukdon ko encode karo, bane hue link ko kabhi nahi.**
