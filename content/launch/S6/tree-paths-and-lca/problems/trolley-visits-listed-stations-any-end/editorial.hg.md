## Samasya

**s se saare listed stations dekhne wali sabse chhoti ride batao.**

```text
Input              Output
8                  9
1 2 3 4 5 -1 6 7
2 3
7 5 6
```

Sample 1 me start 2 hai aur list 7, 5 aur 6. Zaroori sections 2-4, 4-7, 2-5, 2-1, 1-3 aur 3-6 hain, chhe. Do guna 12. Sabse door listed station 6, 3 door hai, to 9 bachta hai.

## Samasya samjho

- Visit ka kram tumhari marzi hai.
- Ride kahin bhi khatam ho sakti hai.
- Jo sections kisi listed station tak nahi jaate, unki zaroorat kabhi nahi.

> **Note:** Do baar chalna lautne ki keemat hai. Sirf aakhri raasta wapas nahi chalna padta.

## Hal tak pahuncho

### Example 1: ek fork

`1 2 3` lo, start 1, list 2 aur 3. Dono sections chahiye, to aana-jaana 4 hai. Station 3 par khatam karo, jo 1 door hai, to 1 bachta hai: 2 tak jao, lauto, phir 3, yaani 3 sections.

**Kyun ye example?** Isme do guna karna aur ek raasta wapas na chalna, dono dikhte hain.

### Brute force

Har station ko ab tak inspect hue har set ke saath aazmao. Har naye listed station se sets do guna hote hain, to sirf chhoti lists chalti hain.

### Optimal

`s` se search karo aur har station ke liye pichhla station yaad rakho. Har listed station se peeche chalo jab tak marked station na mile, chalte hue mark karo; har zaroori section ek baar ginta hai. `s` par lautne wali ride in sab ko do baar chalti hai. Kahin bhi ruk sakte ho, to sabse door listed station par ruko aur uski doori bachao. O(n).

## Code likho

Input padho, `shortestRide` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trolley-visits-listed-stations-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har baar sabse paas wale station par jaana, ya bhool jaana ki lautna nahi hai.

**Zaroori edges do guna karo, phir wo sabse lamba raasta ghatao jo wapas nahi chalna.**
