## Samasya

**Desk 1 khaali hone ke baad ke promotions follow karo aur aakhri khaali desk aur saare saal batao.**

```text
Input                Output
7                    6
30 12 20 9 8 15 11   20 12 15 9 8 0 11
```

Desk 1 ke neeche 12 aur 20 hain, to 20 upar aata hai aur desk 3 khaali hota hai. Uske neeche 15 aur 11 hain, to 15 upar aata hai. Desk 6 khaali hai aur uske neeche kuch nahi.

## Samasya samjho

- `years` desk number ke hisaab se rakhe hain, aur desk `i` ke neeche `2i` aur `2i + 1` hain.
- Har step me ek hi aadmi hilta hai, to sirf ek raasta badalta hai.
- Ek hi desk ho to koi nahi hilta aur desk 1 khaali rehta hai.

> **Note:** Ye heap ka aam removal nahi hai, jisme aakhri item upar bharta hai. Yahan aakhri desk bhara reh sakta hai aur gap neeche kahin bhi ho sakta hai.

## Hal tak pahuncho

### Example 1: upar barabari aur ek desk jiske neeche ek hi aadmi

Saal 8, 6, 6, 5, 2 lo. Desk 2 aur 3 barabar hain, to desk 2 wala upar aata hai. Desk 2 ke neeche desk 4 aur 5 hain jinke saal 5 aur 2 hain, to desk 4 wala upar aata hai. Desk 4 khaali hai: nateeja 6, 5, 6, 0, 2 hai.

**Kyun ye example?** Isse tie ka niyam dikhta hai, aur ye ki aakhri desk ka khaali hona zaroori nahi.

### Brute force

Pehle purani values se gap ka poora raasta likho, phir har value ko ek step upar copy karo. Iske liye doosri list aur doosra pass chahiye.

### Optimal

Agla khaali desk wahi child hai jo upar gaya. To ek index rakho: uska bada child dhoondo, value upar copy karo aur child par jao. Child na ho to 0 likho. 100000 desks ka tree sirf lagbhag 17 level gehra hai.

## Code likho

Input padho, `fillChairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:empty-chair-moves-down-office-run]]

Time complexity O(log n) for the moves, O(n) to read and print hai aur extra space O(1) beyond the list hai.

Aam galti: barabari me daayan child lena, ya aam removal paste karna jo aakhri item ko upar le jaata hai.

**Yaad kiya hua routine lagane se pehle story ka move wala niyam padho.**
