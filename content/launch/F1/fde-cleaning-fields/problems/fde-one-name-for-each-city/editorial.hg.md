## Samasya

**Do type kiye hue cells ko ek official city aur state mein badlo, aur jab unse tay na ho to waisa hi kaho.**

```text
Input
1
{"book": {"states": {"Karnataka": ["KA"], "Maharashtra": ["MH", "Maharastra"], "Bihar": []}, "cities": [{"name": "Bengaluru", "state": "Karnataka", "also": ["Bangalore", "B'lore", "BLR"]}, {"name": "Aurangabad", "state": "Maharashtra", "also": []}, {"name": "Aurangabad", "state": "Bihar", "also": []}]}, "rows": [{"city": "b lore.", "state": "K.A."}, {"city": "BANGALORE", "state": ""}, {"city": "aurangabad", "state": "bihar"}, {"city": "Mysuru", "state": "ka"}]}

Output
{"places": [{"city": "Bengaluru", "state": "Karnataka"}, {"city": "Bengaluru", "state": "Karnataka"}, {"city": "Aurangabad", "state": "Bihar"}, {"city": null, "state": "Karnataka"}]}
```

Pehli do rows dono Bengaluru hain, state do Aurangabad mein se ek chunta hai, aur Mysuru book mein nahi hai.

## Samasya samjho

- Cells ka aur book ka ek hi tarah ka saada roop banta hai.
- Pata state cities kam karta hai. Anjaan state kuch kam nahi karta.
- Koi city nahi aur do cities, dono ka ant `None` hai.

> **Note:** `None` wali rows ko type kiye text ke hisaab se gino. Upar ki das spellings book mein jaati hain, aur agla run lagbhag saaf hota hai.

## Hal tak pahuncho

### Example 1: ek book jisme Hamirpur do states mein hai

`HAMIRPUR` ke saath state `H.P.` ho to ek city bachti hai. State khaali ho to do bachti hain, isliye city `None` hai. `Goa` ho to koi nahi bachti: phir `None`, aur state `Goa` hai.

**Kyun ye example?** Ek hi spelling teeno nateejon se guzarti hai.

### Brute force

Har row ke cell ko book ki har spelling se milao. Saaf hai, aur is size ki book ke liye tez bhi.

### Optimal

`plain` ek baar likho: chhote letters, `&` ka `and`, sirf letters aur digits. State dhoondo, fit hone wali cities list mein jama karo, aur uski lambai dekho. Bahut badi book ho to saadi spelling se cities tak ka dict ek baar bana lo.

## Code likho

Input padho, `find_place` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b) per row, b spellings in the book hai aur extra space O(b) hai.

Aam galti: Pehli fit hone wali city par ruk jaana. Report bhari hui dikhti hai, aur ek Aurangabad ke aadhe log galat state mein hote hain.

**Ek match par bharosa karne se pehle saare matches jama karo.**
