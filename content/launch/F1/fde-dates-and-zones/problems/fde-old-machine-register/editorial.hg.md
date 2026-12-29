## Samasya

**Do digit wale saalon ko unki sadi wapas do, har column ki jaani hui baat ki madad se.**

```text
Input
1
{"today": "2026-12-29", "machines": [{"id": "TC-01", "bought": "14/08/98", "insured_until": "31/03/27"}, {"id": "TC-02", "bought": "05/01/2019", "insured_until": "04/01/24"}, {"id": "MC-03", "bought": "20/11/26", "insured_until": null}]}

Output
[{"bought": "1998-08-14", "id": "TC-01", "insured": true, "insured_until": "2027-03-31"}, {"bought": "2019-01-05", "id": "TC-02", "insured": false, "insured_until": "2024-01-04"}, {"bought": "2026-11-20", "id": "MC-03", "insured": false, "insured_until": null}]
```

Kharid ke liye `98` 2098 nahi ho sakta, aur 1998 ke baad `27` 2027 hai.

## Samasya samjho

- Do columns ke do alag rule hain, kyunki ek beete hue time mein hai aur doosra pehle ke baad aata hai.
- Poori date milayi jaati hai, mahine aur din ke saath.
- Chaar digit wale saal ko kisi rule ki zaroorat nahi.

> **Note:** Har column ki sabse purani aur sabse nayi date nikalkar clerk ko dikhao. 1926 ki crane ek sawaal ke laayak hai.

## Hal tak pahuncho

### Example 1: ghar ke purane kaagazon ka dabba

Aaj 1 March 2030 hai. Kharid `15/02/31`: 2031 aaj ke baad hai, isliye 1931. Uska insurance `14/02/32`: 1931 ki sadi mein 1932, jo kharid se pehle nahi, isliye wahi rehta hai.

**Kyun ye example?** Dono rule lagte hain, aur ek saal ke farq wali do dates dete hain.

### Brute force

Rokne wali date se ek ek saal aazmao jab tak aakhri do digit na mil jaayein. Har date par sau tak koshish, par bharosa karna aasaan hai.

### Optimal

Rokne wali date ki sadi lo aur uske peeche do digit rakho. Date galat taraf gire to use sau saal khiskao. Har date ke liye ek hi tulna kaafi hai, aur `YYYY-MM-DD` text seedhe milaye ja sakte hain.

## Code likho

Input padho, `read_register` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Date library par bharosa. Usme sadi badalne ka saal pakka likha hota hai, aur use tumhare customer ki cranes ka kuch pata nahi.

**Sadi column ke baare mein ek sach se aati hai, kisi constant se nahi.**
