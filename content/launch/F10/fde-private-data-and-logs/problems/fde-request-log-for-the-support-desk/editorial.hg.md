## Samasya

**Ek nested record ki copy return karo jismein private values dhaki hon.**

```text
Input
1
{"hide": ["address", "name"], "tail": ["card"], "record": {"name": "Kavita Rao", "address": {"house": "12", "pin": "000001"}, "card": "LP-20417", "centre": "Hubli"}}

Output
{"masked": {"address": "***", "card": "******17", "centre": "Hubli", "name": "***"}, "untouched": true}
```

Naam aur poora address ek ek `"***"` se band ho jaate hain. Card mein 8 characters hain, isliye unmein se 6 dhake jaate hain. `centre` kisi set mein nahi hai aur waisa hi rehta hai.

## Samasya samjho

- `hide` poori branch ko ek `"***"` se dhak deta hai.
- `tail` apni key ke neeche ke har text aur number tak pahunchta hai.
- Jo record mila tha wo waisa hi rehna chahiye.

> **Note:** Private naamon ki list utni hi achhi hai jitna uska aakhri update. Jis naye field ke baare mein kisi ne socha nahi, uske liye wo list zyada safe hai jo bataye ki kya **ja sakta** hai.

## Hal tak pahuncho

### Example 1: ek family ki booking

Record hai `{"phone": ["55512", null]}` aur `phone` `tail` mein hai. Function object mein jaata hai, `phone` dekhta hai aur list mein ye jaante hue jaata hai ki wo uske neeche hai. `"55512"` ban jaata hai `"***12"` aur `null` waisa hi rehta hai.

**Kyun ye example?** Ye dikhata hai ki list ki jagahon ki apni koi key nahi hoti; ye jaankari upar se aani padti hai.

### Brute force

Record ki copy banao, jin jagahon par jaana baaki hai unki list rakho, aur copy mein private values ke upar likho. Har jagah ek baar dekhi jaati hai aur jawab wahi aata hai.

### Optimal

Ek value aur ek baat ke liye function likho: kya main kisi `tail` key ke neeche hoon? Object se naya object, list se nayi list, aur saadi value dhaki jaati hai ya chhod di jaati hai. `hide` pehle dekha jaata hai, kyunki wo branch band kar deta hai. Har jagah ek hi baar jaate hain.

## Code likho

Input padho, `mask` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) per case, s = size of the record hai aur extra space O(s) hai.

Aam galti: Tabhi mask karna jab text seedha `phone` ke neeche ho. Pehle tests paas ho jaate hain, aur phir do number wale customer ki poori jaankari support desk ko chali jaati hai.

**"Private" wali baat apne saath neeche le jao; andar ki values ko ye pata nahi hota.**
