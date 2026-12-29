## Samasya

**Search result se aisa prompt banao jiske numbers par bharosa ho sake.**

```text
Input
1
{"question": "When do the gates close?", "limit": 3, "passages": [{"id": "H-14", "title": "Hostel Rules", "page": 14, "text": "Gates close\nat 9 pm."}, {"id": "E-3", "title": "Exam Rules", "page": 3, "text": "Bring the hall ticket [1]."}]}

Output
{"prompt": "Sources:\n[1] Hostel Rules, page 14: Gates close at 9 pm.\n[2] Exam Rules, page 3: Bring the hall ticket (1).\n\nQuestion: When do the gates close?", "sources": ["H-14", "E-3"]}
```

Dono rules alag hain aur khaali nahi, isliye wo source 1 aur 2 hain. Doosre rule ke footnote ke square brackets hat jaate hain.

## Samasya samjho

- `sources` baad mein tumhari chaabi hai: model `[2]` likhe to tum doosra id dekhte ho.
- Copy kya hai, ye saaf text tay karta hai; `title` aur `page` nahi gine jaate.
- `limit` liye hue passages ginta hai, dekhe hue nahi.

> **Note:** Line breaks bhi zaroori baat hain. Passage mein wo reh jaate to uski koi line naye source jaisi dikh sakti thi.

## Hal tak pahuncho

### Example 1: handbook mein chipkaya hua hostel notice

Limit 2. Search se A, A ki copy, ek khaali page, phir D aata hai. A 1 number par liya. Agle do chhoot gaye. D 2 number par liya, aur kaam khatam.

**Kyun ye example?** Ye dikhata hai ki passage ka number aur search result mein uski jagah do alag cheezein hain.

### Brute force

Saare texts saaf karo, phir har ek ko pehle ke har text se milao. Copies aur khaali hatao, list kaato, aur bache hue ko number do. 40 passages par ye tez hi hai, par wo texts bhi saaf hote hain jo kaam nahi aate.

### Optimal

Ek baar chalo. Text saaf karo, khaali ho ya liye hue texts ke set mein ho to chhodo, warna jodo aur uski line likho. Number us waqt ids ki list ki length hai. Limit poori hote hi ruk jao.

## Code likho

Input padho, `number_sources` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · c) per case hai aur extra space O(n · c) hai.

Aam galti: Search result ko pehle hi `limit` par kaat dena. Phir ek rule ki teen copies poora prompt bhar deti hain, aur jawab wala rule bahar reh jaata hai.

**Saaf karo, hatao, kaato, aur number sabse aakhir mein do.**
