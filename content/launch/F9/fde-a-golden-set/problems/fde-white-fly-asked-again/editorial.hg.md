## Samasya

**Barabar sawaalon ke har group mein se pehla rakho aur gino ki group kitna bada tha.**

```text
Input
1
[{"id": "Q1", "district": "Akola", "text": "White fly on cotton, what to do?"}, {"id": "Q2", "district": "Akola", "text": "When to sow gram"}, {"id": "Q3", "district": "Akola", "text": "white fly on cotton what to do"}]

Output
[{"asked": 2, "id": "Q1"}, {"asked": 1, "id": "Q2"}]
```

Q1 aur Q3 ek hi district mein ek jaise words ban jaate hain, isliye sirf Q1 rehta hai, do baar poocha gaya. Q2 apna alag sawaal hai.

## Samasya samjho

- `asked` mein rakha hua sawaal bhi gina jaata hai, isliye wo kam se kam 1 hai.
- Rakhi hui `id` us sawaal ki hai jo pehle aaya, uske capitals kaise bhi hon.
- `district` bhi sawaal ko alag banata hai.

> **Note:** Ginti sambhal kar rakho. Usse Meera ko pata chalta hai ki kisaano ke liye kaunse sawaal sabse zaroori hain, bhale test mein har ek ka ek hi vote ho.

## Hal tak pahuncho

### Example 1: urea par teen messages

"1-2 kg urea" se words 1, 2, kg, urea bante hain. "12 kg urea" se 12, kg, urea, isliye wo naya hai. "1 2 KG urea." se phir 1, 2, kg, urea, aur pehla record 2 ho jaata hai.

**Kyun ye example?** Ek sawaal chutki bhar ka hai aur doosra bori ka, aur laaparwah safai dono ko ek bana deti hai.

### Brute force

Har sawaal ko har rakhe hue sawaal se word by word milao. Jawab sahi hai, par 1000 alag sawaalon ki list mein lagbhag paanch laakh comparisons lagte hain.

### Optimal

Text saaf karo, words ko ek space se jodo aur district saath rakho. Ye jodi dict ki key hai. Nayi key ko 1 ginti wala record milta hai, aur jaani hui key sirf apni ginti badhati hai. Har sawaal ko ek baar dekhna kaafi hai, aur dict mein aane ka kram pehle se hai.

## Code likho

Input padho, `keep_one` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Marks ko mita dena. Tab "2.5 ml" badal kar "25 ml" ho jaata hai, aur das guna tez dose wala sawaal test se gayab ho jaata hai.

**Sirf wahi saaf karo jo sahi jawab ko badal nahi sakta.**
