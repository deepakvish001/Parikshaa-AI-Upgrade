## Samasya

**Calls ko ek ek karke mechanics ke din mein lagao, bilkul dispatcher ki tarah, aur batao ki kuch kyun bachi.**

```text
Input
1
{"calls": [{"id": "L-31", "area": "Guindy", "skill": "door", "minutes": 30, "from": "09:00", "to": "12:00", "stuck": false}, {"id": "L-12", "area": "Adyar", "skill": "motor", "minutes": 45, "from": "09:00", "to": "11:00", "stuck": false}, {"id": "L-40", "area": "Guindy", "skill": "door", "minutes": 20, "from": "10:00", "to": "12:30", "stuck": true}, {"id": "L-55", "area": "Adyar", "skill": "rope", "minutes": 60, "from": "09:00", "to": "15:00", "stuck": false}], "mechanics": [{"name": "Arul", "base": "Adyar", "skills": ["motor"], "from": "09:00", "to": "13:00"}, {"name": "Bhavna", "base": "Guindy", "skills": ["door", "motor"], "from": "09:30", "to": "17:00"}], "travel": {"Adyar": {"Adyar": 5, "Guindy": 25}, "Guindy": {"Adyar": 25, "Guindy": 5}}}

Output
{"days": {"Arul": [["L-12", "09:05"]], "Bhavna": [["L-40", "10:00"], ["L-31", "10:25"]]}, "left": [{"id": "L-55", "why": "skill"}]}
```

Sample 1 mein stuck call Bhavna ke saath 10:00 leti hai. Isliye `L-31` uske pehle nahi aa sakti aur 10:25 par shuru hoti hai.

## Samasya samjho

- Window sirf kaam ki shuruaat ke liye hai.
- Ghar ka raasta agli call tak ki drive ki tarah hi gina jaata hai.
- `left` ki do wajah hain, kyunki unke liye do alag phone karne hain: ek customer ko, ek doosri firm ko.

> **Note:** Ye sabse achha mumkin plan nahi hai, aur tumhe ye kehna chahiye. Ye wo plan hai jise Mr. Karim check kar sakte hain, aur wahi pehle aata hai.

## Hal tak pahuncho

### Example 1: 9 se 11 ka din, base ke paas 10 baje ek call, aur 20 minute door ek nayi call

10 se pehle wala gap: 9:20 par wahan, 15 minute kaam, 9:35, aur 9:55 tak wapas. Chalega. 25 minute ka kaam ho to 10:05 par wapas, der ho gayi; phir sirf pehli call ke baad wala gap bachta hai.

**Kyun ye example?** Dono checks dikhte hain, aur ek paanch minute se fail hota hai.

### Brute force

Har call ki window ka ek ek minute dekho aur har mechanic se poocho ki kya wo theek abhi shuru kar sakta hai. Pehla minute jiska jawab haan ho wahi jawab hai. Slow hai, par ispar koi shak nahi kar sakta.

### Optimal

Har din ko aisi list rakho jiske dono siron par base ho. Har gap ki ek hi sabse jaldi shuruaat hai: window ka start aur pahunchne ka time, dono mein se baad wala. Window ka end aur agla stop check karo, aur shuruaat, detour aur naam ke tuples jama karo. Sabse chhota jeetta hai aur list mein usi jagah lagta hai.

## Code likho

Input padho, `plan_day` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c · (c + m)) for c calls and m mechanics hai aur extra space O(c + m) hai.

Aam galti: Calls ko sirf din ke ant mein jodna. Calls urgency se li jaati hain, time se nahi, isliye bahut si lagi hui calls ke aage khaali ghante hote hain.

**Pehle customer ka apna rule maano, har faisla dikhne do, aur plan ko baad mein behtar karo.**
