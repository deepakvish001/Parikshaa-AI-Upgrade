## Samasya

**Un mana kiye topics ke naam batao jinhe message sach mein chhoota hai.**

```text
Input
2
{"message": "Is the second vaccine dose covered?", "blocked": {"medicine": ["dose", "how many tablets"], "money": ["mutual fund"]}, "allowed": ["vaccine dose"]}
{"message": "What dose should I take? Is a Mutual Fund better?", "blocked": {"medicine": ["dose", "how many tablets"], "money": ["mutual fund"]}, "allowed": ["vaccine dose"]}

Output
[]
["medicine", "money"]
```

Pehle message mein allowed `vaccine dose` dono words le leta hai, isliye rokne ko kuch nahi bachta. Doosre mein `dose` aur `mutual fund` akele khade hain.

## Samasya samjho

- Sirf poore words: `refund` ke andar `fund` nahi gina jaata.
- Allowed phrase sirf apne words ko maaf karta hai, doosron ko nahi.
- Ek jagah par kai phrases hon to sabse zyada words wala faisla karta hai.

> **Note:** Word list ek sasta pehla gate hai. Use "how much of the white pill?" nahi dikhta, isliye uske baad aksar model ka faisla aata hai.

## Hal tak pahuncho

### Example 1: do cheezon ka ek sawaal

Words hain "gold", "plan", "or", "gold", "coin". `gold plan` allowed hai, `gold` money mein blocked hai. Word 1 par lamba `gold plan` jeetta hai aur hum "or" par koodte hain. Word 4 par sirf `gold` baithta hai, isliye money likha jaata hai.

**Kyun ye example?** Wahi word ek line mein ek baar theek hai aur baad mein theek nahi.

### Brute force

Har wo jagah likho jahan koi phrase hai. Jagah se sort karo, lambe pehle, aur wahi lo jo pehle liye hue par na chadhe. Har word par har phrase dekha jaata hai.

### Optimal

Saare phrases ek dict mein rakho, allowed walon ke saath `None`. Words par chalo. Har jagah pehle sabse lambi length try karo; pehla hit faisla karta hai, aur walk uske peeche se chalti hai. Har word kuch hi baar dekha jaata hai.

## Code likho

Input padho, `off_topics` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(w · m) for w words and phrases of at most m words hai aur extra space O(w + p) hai.

Aam galti: Pehle allowed list dekh kar poore message ko jaane dena. Log ek message mein do baatein poochhte hain, aur dikkat doosri mein hoti hai.

**Sabse lambe phrase ko faisla karne do, aur sirf un words ka jo uske andar hain.**
