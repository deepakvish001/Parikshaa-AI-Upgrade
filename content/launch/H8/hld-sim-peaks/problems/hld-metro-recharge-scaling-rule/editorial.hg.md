## Samasya

**Aisa rule dhoondo jo bheed ke liye tez ho, raat me kam kharch kare, aur unhi servers ko baar baar jode aur hataye nahi.**

```text
Input
2
{"load": [500, 600, 900, 1300, 1800, 2300, 2400, 2000, 1500, 1000, 700, 500], "server_rps": 500, "start": 2, "least": 1, "most": 8, "max_turns": 1, "price": 10, "budget": 510}
{"load": [500, 600, 3000, 3000, 600, 500], "server_rps": 500, "start": 2, "least": 1, "most": 8, "max_turns": 0, "price": 10, "budget": 330}

Output
{"up": 80, "down": 40, "step": 2}
overload:ok turns:ok cost:ok
null
no design
```

Pehle din load ek baar me kuch sau badhta hai, isliye rule saath chal paata hai. Doosre din wo uchhalta hai, aur us uchhaal ke liye jode servers kabhi wapas nahi kiye ja sakte.

## Samasya samjho

- Rule slot ko tabhi dekhta hai jab wo beet chuka ho, isliye uski madad ek slot der se aati hai. `up` aur 100 ke beech ki jagah tab tak chalni chahiye.
- Neecha `up` surakshit aur mehenga hai. Bada step tez aur mehenga hai.
- Ooncha `down` paisa bachata hai, jab tak wo itna ooncha na ho ki rule abhi jode hue servers hata de.

> **Note:** Rule ko ghante ka kuch pata nahi. Wo ek hi number par chalta hai: servers kitne busy hain.

## Hal tak pahuncho

### Example 1: rule kab flap karta hai

6 slots ka ek din lo, har slot me load 1300. Ek server 500 leta hai, `start` 4 hai, `up` 60, `step` 2. `down` 45 ho to fleet 4, 6, 4, 6, 4, 6 chalti hai: 65% busy par rule 2 jodta hai, 43% par unhe hata deta hai. Load hila tak nahi, aur din me 4 turns ho gaye. `down` 40 ho to fleet 4, 6, 6, 6, 6, 6 rehti hai, 0 turns ke saath.

**Kyun ye example?** Ek step khud hi badal deta hai ki servers kitne busy hain. Dono limits ke beech ka gap us badlaav se bada hona chahiye.

### Brute force

Report se ek ke baad ek rule poochho jab tak ek na tike. Chalta hai, kyunki rules sirf 4000 hain, par ye nahi batata ki shaant din kitne ka padta hai.

### Optimal

Teen numbers ke 20, 20 aur 10 vikalp milkar 4000 rules banate hain. Din me zyada se zyada 48 slots hain, isliye sab pal bhar me chal jaate hain. Overload ya zyada turns wale rules hatao. Bache hue me sabse sasta budget se milao: wo mehenga hai to har rule mehenga hai.

## Code likho

Input padho, `rule` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rules · slots) hai aur extra space O(1) hai.

Aam galti: 70 aur 60 jaisi limits kisi aur site se utha lena. Gap kaafi hai ya nahi, ye step aur servers ki ginti par nirbhar hai: 3 me 1 aur server bahut kuch badalta hai, 50 me 1 aur lagbhag kuch nahi.

**Jaldi jodo, der se hatao, aur gap ek step se bada rakho.**
