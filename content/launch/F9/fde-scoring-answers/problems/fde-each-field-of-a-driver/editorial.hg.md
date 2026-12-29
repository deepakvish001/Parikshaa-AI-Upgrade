## Samasya

**Har field ke liye gino ki wo kitni baar sahi, galat, khaali chhodi ya banayi hui thi, aur batao kaunsi field pehle check karni hai.**

```text
Input
1
{"fields": ["licence", "city"], "resumes": [{"key": {"licence": "HMV", "city": "Pune"}, "read": {"licence": "HMV", "city": "Nashik"}}, {"key": {"licence": "LMV", "city": "Ujjain"}, "read": {"licence": "LMV", "city": ""}}, {"key": {"licence": "HMV"}, "read": {"licence": null, "city": "Pune", "name": "Ram"}}]}

Output
{"check_first": "city", "fields": {"city": {"invented": 1, "missing": 1, "right": 0, "wrong": 1}, "licence": {"invented": 0, "missing": 1, "right": 2, "wrong": 0}}}
```

City mein har tarah ki ek galti hai aur licence mein sirf ek missing value, isliye Balwinder ko city pehle check karni chahiye.

## Samasya samjho

- `missing` ki keemat driver ko ek phone call hai. `invented` zyada bura hai, kyunki kisi ko dikhta nahi ki baat sach nahi hai.
- `0` aur `False` resume ki sachchi baatein hain.
- Poora `read` `None` ho sakta hai; tab key ki har value missing hai.

> **Note:** Dono taraf kuch nahi wala joda bahar rehta hai, warna jo field shayad hi kisi resume mein hai wo lagbhag perfect dikhegi.

## Hal tak pahuncho

### Example 1: chaar drivers ka badge number

Key 41, 42, kuch nahi, kuch nahi. Read 41, kuch nahi, 43, kuch nahi. Yaani ek right, ek missing aur ek invented, aur chautha driver nahi ginta.

**Kyun ye example?** Table ki chaar rows, jinme match ya kuch nahi hai, ek ek baar aa jaati hain.

### Brute force

Har resume aur field ke liye ek label wali lambi list banao, phir har label ko baar baar gino. Numbers sahi hain, par list poore data jitni lambi hai.

### Optimal

Har field ke chaar counters rakho. Do jawab nikalo, key mein value hai kya aur reading mein hai kya, aur chaaron raaste unhi se nikalte hain. Values ko waise milao jaise JSON unhe likhta hai. Har resume ki har field ek baar dekhi jaati hai.

## Code likho

Input padho, `field_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r · f) hai aur extra space O(f) hai.

Aam galti: `if not value` likhna. Tab 0 accidents wala driver khaali form wala driver lagta hai, aur sabse achhe resumes fail gine jaate hain.

**Pehle poochho ki value hai bhi ya nahi, aur uske baad hi ki wo wahi hai ya nahi.**
