## Samasya

**Har boat ke liye wo boli batao jahan se use best plan me raat milne lagti hai.**

```text
Input     Output
4         5 5 6 0
1 2 2 4
8 6 5 3
```

Boats 1, 2 aur 4 chuni jaati hain, aur raat 1 aur 2 ek full hissa banati hain jiske liye boats 1, 2 aur 3 ladti hain.

## Samasya samjho

- Ek raat me ek boat rukti hai, aur boat ko deadline tak ki raat chahiye.
- Seema sirf baaki boats par nirbhar hai.
- n se badi deadline n jaisi hai.

> **Note:** Boli ko badi se chhoti lene par ek best plan mil jaata hai.

## Hal tak pahuncho

### Example 1: ek full hissa

Deadlines 1, 3, 3, 3 aur boli 9, 6, 5, 4 lo. Pehli teen chuni jaati hain aur raat 3 full hai. Boli 4 wali boat ko unme sabse sasti, 5, se aage jaana hai. Kisi chuni boat ki jagah sirf wahi boat le sakti hai, to har ek ki seema 4 hai.

**Kyun ye example?** Muqabla deadline nahi, uske baad ki full raat tay karti hai.

### Brute force

Boats ke saare sets try karo aur har boat ke saath aur bina best total milao. Ye exponential hai.

### Optimal

Free raaton ke union-find ke saath boli ke order me greedy chuno. Raat t full hai jab t chuni boats ki deadline t se zyada na ho. Deadline d wali bahar boat, d par ya uske baad ki pehli full raat T ke neeche hai; andar aane ke liye use T tak ki deadline wali kisi chuni boat ki jagah leni hogi, to seema unme sabse sasti hai. Deadline e wali chuni boat ki jagah bahar boat tabhi le sakti hai jab uska T kam se kam e ho, to seema aisi sabse badi boli hai, ya koi na ho to 0.

## Code likho

Input padho, `lowestBids` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mooring-night-lowest-winning-b-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: bahar boat ko sirf uski apni deadline tak ki boats se milana, jabki set me baad wali boat shuruaati raat le sakti hai.

**Greedy sets me adla-badli tight prefixes tay karte hain.**
