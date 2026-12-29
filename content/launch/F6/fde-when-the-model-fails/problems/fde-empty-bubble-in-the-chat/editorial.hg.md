## Samasya

**Har reply ke liye tay karo: dikhana hai, dobara poochhna hai, ya insaan ko bulana hai.**

```text
Input
1
{"phrases": ["i can't help", "i am unable to"], "replies": [{"stop": "end", "text": " Your bag is in Pune.\n"}, {"stop": "end", "text": ""}, {"stop": "end", "text": "Sorry, I can't help with medicine."}, {"stop": "refused", "text": "Your bag"}, {"stop": "end"}]}

Output
[{"do": "show", "text": "Your bag is in Pune."}, {"do": "again"}, {"do": "person"}, {"do": "person"}, {"do": "again"}]
```

Ek reply asli jawab hai, do mein kuch nahi hai, ek shabdon mein mana karti hai aur ek apne stop word mein.

## Samasya samjho

- `stop` text se pehle bolta hai: refusal se pehle ka aadha sentence jawab nahi hai.
- "Kuch nahi" ke kai roop hain, `None` unme se sirf ek hai.
- Model shuruaat mein hi mana karta hai. Baad mein "I can't" zyadatar ek sachchi limit hoti hai.

> **Note:** Teeno results ki ginti rakho. Kisi ghante mein `again` badhe to provider mein dikkat hai, chahe ek bhi call fail na hui ho.

## Hal tak pahuncho

### Example 1: Nagpur ki bag desk par ek raat

Text lo "OK! I cannot help". Stop word `end` hai, letters hain, aur pehla sentence sirf "OK" hai. Phrase `i cannot help` hone par bhi reply dikhti hai. "OK!" na hota to wo insaan ke paas jaati.

**Kyun ye example?** Ye dikhata hai ki pehla sentence kahan khatam hota hai, us par kitna kuch tika hai. Isliye ye rule customer ke saath likh lo.

### Brute force

Pattern se pehla sentence kaato aur uski har jagah par har phrase try karo. Texts chhote hain, isliye ye bhi kaafi tez hai.

### Optimal

Chaaron rules upar se neeche dekho aur jo pehla fit ho wahin return karo. Ek hi test, "koi letter ya digit hai kya", har tarah ka khaalipan pakad leta hai. Phrase ke liye chhote letters aur seedhe apostrophe wali copy par kaam karo, aur us copy ko pehle ant wale nishaan par kaato. Dikhane wala text original se aata hai.

## Code likho

Input padho, `sort_reply` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · p) per reply hai aur extra space O(n) hai.

Aam galti: `if not text` se test karna. Dots, khaali code fence aur na dikhne wala character, teeno is test se nikal kar passenger tak pahunch jaate hain.

**Reply tabhi jawab banti hai jab tumne use dekh liya ho.**
