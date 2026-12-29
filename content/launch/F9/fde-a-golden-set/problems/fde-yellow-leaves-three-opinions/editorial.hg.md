## Samasya

**Rules ke tay kram se har vivaad wale sawaal ko ek label do, ya kaho ki wo open hai.**

```text
Input
1
{"experts": {"paddy": "Asha"}, "senior": "Dev", "questions": [{"q": "Q1", "crop": "paddy", "votes": [{"who": "Bilal", "label": "water"}, {"who": "Chitra", "label": "water"}, {"who": "Asha", "label": "pest"}]}, {"q": "Q2", "crop": "paddy", "votes": [{"who": "Bilal", "label": "water"}, {"who": "Asha", "label": "manure"}, {"who": "Dev", "label": "pest"}]}, {"q": "Q3", "crop": "onion", "votes": [{"who": "Bilal", "label": "water"}, {"who": "Dev", "label": "pest"}, {"who": "Asha", "label": "manure"}]}]}

Output
[{"how": "majority", "label": "water", "q": "Q1"}, {"how": "expert", "label": "manure", "q": "Q2"}, {"how": "senior", "label": "pest", "q": "Q3"}]
```

Q1 mein teen mein se do ki majority hai, bhale paddy ki expert kuch aur sochti ho. Q2 mein majority nahi, isliye Asha tay karti hai. Onion ka expert nahi hai, isliye Q3 Dev ke paas jaata hai.

## Samasya samjho

- `unsure` sabse pehle hatta hai, isliye aadhe se zyada ke liye kitne vote chahiye, ye badal jaata hai.
- `how` label ke saath rakha jaata hai: baad mein dikhta hai ki set ka kitna hissa ek hi insaan par tika hai.
- `open` ek sachcha nateeja hai, error nahi.

> **Note:** Suljhane ke baad wo sawaal dekho jinmein expert chahiye tha. Agar sab unhi do labels ke hain, to labels ki guide mein ek nayi line chahiye.

## Hal tak pahuncho

### Example 1: chilli ke sawaal par paanch vote

Votes hain pest, pest, unsure, water, disease. Chaar raay bachti hain aur pest ke paas do hain, yaani sirf aadhi. Chilli ki expert ne unsure kaha, isliye yahan uski raay nahi. Senior ne water kaha, to senior ke rule se label water hai.

**Kyun ye example?** Ye saare rules se guzarta hai, aur sabse zyada vote wala pest phir bhi nahi jeetta.

### Brute force

Har rule kya kahega ye nikalo, jawab ek line mein rakho aur pehla jo khaali na ho wo lo. Nau votes par kharcha kuch nahi, par ye unse bhi poochhta hai jinki zaroorat nahi thi.

### Optimal

Insaan se label ka raay wala dict banao. Labels gino aur ginti ke do guna ko raay ki sankhya se milao. Phir usi dict mein expert ka naam aur senior ka naam dekho. Har step jawab milte hi return karta hai.

## Code likho

Input padho, `settle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(v) per question hai aur extra space O(v) hai.

Aam galti: Sabse zyada vote wala label le lena. Paanch mein se do sabse bada group hai, phir bhi teen log usse sehmat nahi.

**Golden set ke har label ki ek wajah hoti hai, aur wajah sambhal kar rakhni chahiye.**
