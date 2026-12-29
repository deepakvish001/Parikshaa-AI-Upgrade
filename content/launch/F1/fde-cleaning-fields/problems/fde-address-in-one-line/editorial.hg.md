## Samasya

**Address ki line ko uske khaanon mein baanto, aur batao ki type ki hui city aur PIN ek hi baat kehte hain ya nahi.**

```text
Input
1
{"book": {"302": {"city": "Jaipur", "state": "Rajasthan"}, "324": {"city": "Kota", "state": "Rajasthan"}}, "lines": ["12, M.G. Road, Jaipur - 302 001, Rajasthan", "Shop 4,Nr. Bus Stand,  KOTA, PIN: 324005"]}

Output
{"agrees": true, "city": "Jaipur", "pin": "302001", "state": "Rajasthan", "street": "12, M.G. Road"}
{"agrees": true, "city": "Kota", "pin": "324005", "state": "Rajasthan", "street": "Shop 4, Nr. Bus Stand"}
```

PIN book se Jaipur aur Kota deta hai, dono naam poore part ki tarah type hue the, aur jo bacha wo street hai.

## Samasya samjho

- PIN sabse pakka hissa hai, isliye sab wahin se shuru hota hai.
- Book batati hai ki kaunsi city dhoondni hai. Line mein jagah dekh kar city ka andaaza kabhi nahi lagate.
- `agrees` alarm hai: `False` matlab kisi insaan ko dekhna hai.

> **Note:** Takraav khud theek mat karo. Tumhari mez se galat digit aur galat city dono barabar mumkin lagte hain; patient ko pata hai.

## Hal tak pahuncho

### Example 1: `Meter 411302, Pune Nagar, Kota 324 007`

Do groups mein chhe digits hain, aur aakhri PIN hai, `324007`. Parts hain `Meter 411302`, `Pune Nagar` aur `Kota`. Book `324` ke liye Kota kehti hai, wo part hat-ta hai, aur `agrees` `True` hai.

**Kyun ye example?** Isme pehle ek aisa number hai jo PIN jaisa dikhta hai, aur ek street jisme city ka naam hai.

### Brute force

Line ke ant se letter by letter peeche chalo aur har jagah chhe akele digits dekho. Lamba hai, par isme koi pattern galti nahi chhupa sakta.

### Optimal

"Pehle digit nahi" aur "baad mein digit nahi" wala ek pattern groups dhoondta hai; aakhri rakho. Wahan comma lagao, parts saaf karo, aur wo aakhri poora part hatao jo city ke barabar hai, phir state wala.

## Code likho

Input padho, `split_address` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c) per line, c letters hai aur extra space O(c) hai.

Aam galti: City ka naam `replace` se hatana. Tab Jaipur Road ka patient sirf "Road" mein rehta hai.

**Us hisse se shuru karo jiska roop tay hai, aur baaki hisson se use jaancho.**
