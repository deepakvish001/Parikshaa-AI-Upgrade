## Samasya

**Request ko desk se desk tak sab pata baaton ke saath le jao, aur ruk jao jab desk ko phir wahi sab dikhega.**

```text
Input
1
{"start": "visa", "request": "Oman in May", "most": 10, "desks": {"visa": [{"to": "planner", "facts": {"country": "India"}, "note": "Need the dates"}], "planner": [{"to": "visa", "facts": {"country": null}, "note": "Visa first"}]}}

Output
{"asked": [{"facts": {}, "name": "visa", "notes": 0}, {"facts": {"country": "India"}, "name": "planner", "notes": 1}], "returned": {"paper": {"facts": {"country": "India"}, "notes": [{"by": "visa", "note": "Need the dates"}, {"by": "planner", "note": "Visa first"}], "request": "Oman in May"}, "person": "going round"}}
```

Visa desk paper `{"country": "India"}` ke saath chhodti hai. Planner bina kisi nayi baat ke wapas bhejta hai, isliye reason `going round` hai.

## Samasya samjho

- Paper facts le jaata hai, sirf aakhri note nahi.
- `None` kehta hai "mujhe nahi pata" aur use doosri desk ki jaankari nahi mitaani chahiye.
- Doosri baar jaana sahi hai jab koi nayi baat ho.

> **Note:** `most` phir bhi zaroori hai. Do desks jo ek hi date ko idhar udhar badalti rahein, unke paas hamesha nayi baat hoti hai, aur use sirf ginti rokti hai.

## Hal tak pahuncho

### Example 1: ek parivaar, do desks aur ek gayab date

Planner 4 log likhkar aage deta hai. Visa desk country jodti hai aur wapas deti hai: ye nayi baat hai, isliye planner ko paper milta hai. Wo kuch nahi jodta aur phir visa desk ko deta hai. Us desk ne theek inhi facts ke saath paper chhoda tha, isliye insaan leta hai.

**Kyun ye example?** Pehli wapsi kaam ki hai aur doosri nahi, jabki bahar se dono ek jaisi dikhti hain.

### Brute force

Saare hand overs ka log rakho aur jab facts chahiye, shuru se nikaalo. Ye dheema hai, par rakhna ek hi cheez hoti hai.

### Optimal

Pehle paper taaza karo, phir uske facts ki copy desk ke naam se rakho. Agli desk ke rakhe hue facts ko paper se milao. Barabar hon to ruko; warna ginti dekho aur aage badho.

## Code likho

Input padho, `handle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h · f) per case, for h hand overs and f facts hai aur extra space O(d · f) for d desks hai.

Aam galti: Copy ki jagah wahi dict rakhna. Tab baad ka har fact usme bhi aa jaata hai, aur har wapsi ghoomna lagti hai.

**Request kisi desk par wapas aa sakti hai, par sirf nayi baat ke saath.**
