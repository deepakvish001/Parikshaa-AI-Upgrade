## Samasya

**Do label sheets ko unke common sawaalon par milao aur gino ki kaunse labels aapas mein mil jaate hain.**

```text
Input
1
{"first": [{"q": "Q1", "label": "pest"}, {"q": "Q2", "label": "Disease"}, {"q": "Q3", "label": "water"}], "second": [{"q": "Q1", "label": "pest "}, {"q": "Q2", "label": "manure"}, {"q": "Q3", "label": "water"}]}

Output
{"both": 3, "mixed": [["disease", "manure", 1]], "percent": 67, "same": 2}
```

Safai ke baad Q1 aur Q3 barabar hain, Q2 nahi. Yaani 3 mein se 2, 66.7 percent, jo round hokar 67 hai, aur `mixed` mein labels ki ek jodi hai.

## Samasya samjho

- `both` sawaal ginta hai, rows nahi, kyunki ek sawaal kai baar type ho sakta hai.
- `mixed` labels ki jodi ginta hai, kisi ki galti nahi: abhi kisi ko nahi pata ki sahi kaun hai.
- Common sawaal na hon to `percent` `null` hai; 0 ka matlab hota ki dono hamesha alag hain.

> **Note:** Jab lagbhag har sawaal pest ka ho to bada percent kismat se bhi aa sakta hai. Kismat ko alag karne wala naap ML track mein apna alag sawaal hai.

## Hal tak pahuncho

### Example 1: chaar sawaal, ek do baar type hua

Pehli sheet kehti hai pest, seed, aur sawaal 3 par pehle water phir manure. Doosri kehti hai pest, seed, disease, aur sawaal 4 par kuch nahi. Teen sawaal common hain, do barabar, yaani 67 percent, aur disease ke saath manure ek baar mila.

**Kyun ye example?** Ismein badla hua mann bhi hai aur khaali jagah bhi, jo asli sheets mein hamesha milte hain.

### Brute force

Har sawaal ke liye dono sheets ko peeche se dekho jab tak aakhri label na mile. 2000 rows wali sheets par ye chhoti si file ke liye laakhon baar dekhna hai.

### Optimal

Har sheet ko ek baar padh kar dict banao, jahan baad ka label pehle wale ki jagah leta hai aur khaali label chhoot jaata hai. Pehle dict ki un keys par chalo jo doosre mein bhi hain. Alag labels ki har jodi sort karke gino, aur ant mein ginti sort karo.

## Code likho

Input padho, `compare_sheets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) per case hai aur extra space O(n) hai.

Aam galti: Saare sawaalon se divide karna. Tab aadhi bhari sheet aisi dikhti hai jaise do log kabhi sehmat hi nahi hote.

**Asehmati labels ke baare mein khabar hai, isliye sirf kitni nahi, kaunse labels par hai ye bhi batao.**
