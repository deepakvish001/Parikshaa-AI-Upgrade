## Samasya

**Sirf wo values rakho jinka quote sach mein customer ke message mein hai, aur jo poochna hai uski list banao.**

```text
Input
2
{"message": "Need a hotel in Goa for 2 nights", "answer": {"to": {"value": "Goa", "quote": "hotel in Goa"}, "nights": {"value": 2, "quote": "for 2 nights"}, "date": {"value": "2027-01-10", "quote": "10 January"}}, "required": ["to", "date", "nights"]}
{"message": "Train to Pune please", "answer": {"to": {"value": "Pune", "quote": "to Pune"}, "class": {"value": null, "quote": null}}, "required": ["travellers", "to"]}

Output
{"ask": ["date"], "request": {"date": null, "nights": 2, "to": "Goa"}}
{"ask": ["travellers"], "request": {"class": null, "to": "Pune", "travellers": null}}
```

Goa aur 2 nights ke words message mein hain. Date ka quote kisi ne likha hi nahi, isliye wo `None` hoti hai aur poochi jaati hai.

## Samasya samjho

- `quote` ek daava hai. Sach hai ya nahi, ye message batata hai.
- Unknown bhi ek nateeja hai: field `request` mein `None` ke saath rehti hai.
- `ask` `required` ke kram mein hai.

> **Note:** Isse banaye hue quotes pakde jaate hain, galat samajh nahi. Model "4 March" sahi quote karke bhi doosri date likh sakta hai, isliye value ko alag se check karo.

## Hal tak pahuncho

### Example 1: ek taxi request

Message hai "Cab at  SIX, no luggage". Value `6` quote "at six" ke saath rakhi jaati hai, kyunki chhote akshar aur ek space dono texts ko ek jaisa bana dete hain. `bags` `0` hai, "no luggage" ke saath: rakha. `city` `"Pune"` hai par quote khaali: unknown.

**Kyun ye example?** Ek value ko saada roop chahiye, ek zero hai, aur ek ka quote kuch saabit nahi karta.

### Brute force

Message par chalo aur har jagah quote ko akshar ba akshar milao. Search andar se yahi karta hai; khud likhne se bas galti ki jagah badhti hai.

### Optimal

Dono texts ko saade roop mein lao: chhote akshar, ek ek space. Phir kram se dekho: value hai, wo unknown wala word to nahi, quote hai, aur wo message mein hai. Ant mein `required` par chalo aur jo `None` hai use jodo.

## Code likho

Input padho, `keep_what_was_said` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f · m) per case hai aur extra space O(m) hai.

Aam galti: `if not value` likhna. Tab jis customer ne "no children" kaha, usse poocha jaata hai ki bachche kitne hain.

**Khaali jagah wale form ka daam ek sawaal hai; andaaze wale form ka daam galat booking hai.**
