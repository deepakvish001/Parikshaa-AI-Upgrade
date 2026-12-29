## Samasya

**Findings ki lambi list ko kuch causes mein badlo, aur sabse zyada bachchon ko rokne wala cause sabse upar rakho.**

```text
Input
1
{"findings": [{"school": "GPS Tola", "row": 7, "column": "phone", "problem": "empty"}, {"school": "GPS Tola", "row": 7, "column": "age", "problem": "not a number"}, {"school": "GPS Tola", "row": 9, "column": "phone", "problem": "empty"}, {"school": "KV 2", "row": 12, "column": "class", "problem": "not in the list"}], "top": 2}

Output
{"causes": [{"children": 2, "column": "phone", "first": ["GPS Tola", 7], "only": 1, "problem": "empty"}, {"children": 1, "column": "class", "first": ["KV 2", 12], "only": 1, "problem": "not in the list"}], "children": 3, "others": {"causes": 1, "children": 1}}
```

Khaali phone do bachchon ko rokta hai. Baaki do causes ek ek ko. Row 12 wale bachche mein aur kuch galat nahi, jabki row 7 mein phone ki galti bhi hai, isliye `class` `age` se pehle aata hai.

## Samasya samjho

- Bachcha matlab school aur row dono saath mein.
- `only` batata hai ki sirf ye cause theek karne se kitna kaam khatam hota hai.
- Baaki causes bhi bachchon mein gine jaate hain, jodkar nahi.

> **Note:** Page ki pehli line ke liye officer kisi ko phone karegi. `first` use baat karne ke liye ek asli row deta hai.

## Hal tak pahuncho

### Example 1: do causes jinmein bachche barabar hain

`age` aur `phone` dono 5 bachchon ko rokte hain. `age` mein 4 ki koi aur galti nahi, `phone` mein sirf 1 ki. `age` theek karte hi 4 bachche chhoot jaate hain, isliye wo pehle hai, chahe purani report mein `phone` ki lines zyada thi.

**Kyun ye example?** Ye dikhata hai ki messages ki ginti bache hue kaam ke baare mein kam hi batati hai.

### Brute force

Jo dohraaya hai use hatao. Phir har cause ke liye poori list par ek baar chalo. 25 causes aur 2,000 findings par chal jaata hai, par har sawaal sab kuch dobara padhta hai.

### Optimal

List ek baar padho. Bachche ko uske cause ke set mein daalo, cause ko bachche ke set mein, aur pehli finding yaad rakho. Sets ke size hi jawab hain. Causes ko chaar hisson wali ek key se sort karo, aur `top` ke baad wale sets ko mila do.

## Code likho

Input padho, `one_page` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f) for f findings, and sorting the causes hai aur extra space O(f) hai.

Aam galti: Chhote causes ki ginti jod dena. Jod zile ke bachchon se bhi bada ho sakta hai, aur officer ye dekh legi.

**Un logon ko gino jo ruke hain, un lines ko nahi jo shikayat karti hain.**
