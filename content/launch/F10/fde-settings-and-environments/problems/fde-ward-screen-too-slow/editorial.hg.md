## Samasya

**Har setting ki wo value nikalo jo use ho rahi hai, aur batao wo kis jagah se aayi.**

```text
Input
1
{"defaults": {"refresh_seconds": 60, "beds_per_page": 8, "title": "Ward"}, "file": {"refresh_seconds": 15, "refresh_rate": 5}, "env": {"title": "Karur, first floor"}}

Output
{"beds_per_page": {"from": "default", "value": 8}, "refresh_seconds": {"from": "file", "value": 15}, "title": {"from": "env", "value": "Karur, first floor"}}
```

15 file se aata hai, title environment se, aur 8 default hai, kyunki `beds_per_page` kisi ne set nahi kiya.

## Samasya samjho

- Sirf `defaults` ke naam settings hain; file mein galat spelling wala naam kuch nahi karta.
- `null` talaash ko agli jagah bhejta hai.
- `from` wahi hai jo helpdesk ko phone par chahiye: value badalne kahan jaana hai.

> **Note:** Kai asli programs start hote waqt yahi table print karte hain.

## Hal tak pahuncho

### Example 1: pharmacy counter ka printer

Default mein `copies` 2 hai, file mein 1 aur environment mein 0. Talaash pehle environment kholti hai aur 0 paati hai. Ye ek value hai, isliye wahin rukti hai: 0 copies, `env` se.

**Kyun ye example?** 0 dikhata hai ki value aur "set nahi" alag cheezein hain.

### Brute force

Saare defaults copy karo, unke upar file ki values likho, phir environment ki. Aakhri likhne wala jeetta hai, isliye likhne ka order taaqat ke order ka ulta hai. Speed yahan utni hi hai; bas anjaan naam aur `null` do baar chhodne padte hain.

### Optimal

`defaults` ke naamon par chalo. Pehle environment se poocho, phir file se, aur jo pehli value `None` na ho wahin ruk jao. Dono mein na mile to default lo. Value ke saath uski jagah bhi rakho.

## Code likho

Input padho, `settle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d) per server, d the settings in defaults hai aur extra space O(d) hai.

Aam galti: `env.get(name) or file.get(name) or default` likhna. Dikhne mein saaf hai, par chuna hua `false` wapas `true` ban jaata hai.

**Har setting ke saath print karo ki wo kahan se aayi, aur "meri file maan hi nahi raha" wali aadhi calls ek minute mein khatam ho jaati hain.**
