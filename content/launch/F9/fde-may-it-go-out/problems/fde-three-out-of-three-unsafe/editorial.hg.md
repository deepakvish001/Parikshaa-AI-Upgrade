## Samasya

**Har kind ke liye batao ki jo labels abhi baaki hain, kya wo jawab badal sakte hain.**

```text
Input
1
{"kinds": {"unsafe_food": [3, 3], "late": [19, 20], "rider": [10, 14]}, "need": 20, "floor": 90}

Output
{"late": ["passes", 0], "rider": ["fails", 0], "unsafe_food": ["cannot say", 3]}
```

Unsafe food ke teen sahi hain, phir bhi 17 khuli hain aur unme se teen galat use dubo dengi. Rider ke 4 galat hain jabki 2 allowed hain, isliye wo bina kisi aur label ke fail hai.

## Samasya samjho

- `need` test se pehle tay hua tha; usse kam wali kind bhi pakki ho sakti hai.
- "cannot say" ek imaandaar teesra jawab hai, narm paas nahi.
- `more` sabse achha case hai: wo batata hai ki jaldi se jaldi kab dobara dekhna kaam ka hai.

> **Note:** Rare kinds nayi complaints ka intezaar karne se nahi bharti. Customer se pichhle saal ke records mein se us kind ki purani complaints maango.

## Hal tak pahuncho

### Example 1: bees complaints, floor 90

18 mein se 16 sahi hain. Paas ke liye 20 mein se 18 sahi chahiye, yaani 2 sahi kam hain. Zyada se zyada 2 galat ho sakti hain aur 2 hain, isliye ek aur galat se khatam. `more` 1 hai.

**Kyun ye example?** Do mein se jo ant paas hai wahi jawab deta hai.

### Brute force

Ek ke baad ek complaint jodo, ek baar sahi aur ek baar galat, jab tak sabse achha aur sabse bura ant ek na ho jaayein. 2000 khuli complaints par ek kind ke liye hazaaron steps lagte hain.

### Optimal

`need` aur `of` mein se bada total lo. Paas ke liye chahiye sahi jawab upar ki taraf poore number tak round karo. Usme kitne kam hain, aur allowed se ek zyada galat hone mein kitne kam hain, ye do farq hain. Koi 0 ya kam ho to kind pakki, warna chhota wala `more` hai.

## Code likho

Input padho, `settle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) per case hai aur extra space O(k) hai.

Aam galti: Jo dekha uska percentage bata dena. Tab teen complaints ka 100 percent usi table mein khada hota hai jisme paanch sau ka 94 percent hai.

**Score batane se pehle poocho ki jo nahi dekha wo uska kya kar sakta hai.**
