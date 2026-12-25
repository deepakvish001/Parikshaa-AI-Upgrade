## Samasya

**Sabse kam kul cost ke phones kharido taaki har gaon ko warning mile, aur unki ginti batao.**

```text
Input         Output
6 5           2 7
8 3 1 4 7 2
0 0 0 0 1 0
1 2
2 1
2 3
4 3
5 6
```

Groups hain {1,2}, {3}, {4}, {5} aur {6}. Group {3} aur {6} relays se warn hote hain. Group {5} ke paas radio hai. Sirf {1,2} aur {4} ko phone chahiye, 3 aur 4 rupaye ke.

## Samasya samjho

- Relay one-way hai, to `u` ka `v` ko warn karna ye nahi batata ki `v` bhi `u` ko warn karega.
- Radio aur phone ka kaam ek hi hai: us gaon se warning shuru hoti hai.
- Costs positive hain, to jahan ek phone kaafi hai wahan koi plan do nahi kharidta.

> **Note:** Total 4·10^10 tak ja sakta hai, isliye use 64-bit number me rakho.

## Hal tak pahuncho

### Example 1: ek loop aur uski poonch

Gaon 1 aur 2 ek doosre ko relay karte hain, aur 2 gaon 3 ko, costs 6, 4, 1 aur koi radio nahi. Groups hain {1,2} aur {3}. Group {3} ko pehla group warn karta hai, to sabse sasta hokar bhi use kuch nahi chahiye. Gaon 2 par ek phone 4 rupaye ka hai.

**Kyun ye example?** Yahan sabse sasta gaon bekaar hai, jo saste phones pehle kharidne wale greedy ko tod deta hai.

### Brute force

Gaon ke saare sets aazmao aur har ek se warning failao. 40000 gaon par 2^40000 sets hain. Har gaon se ek search bhi karib 10^9 steps hai.

### Optimal

Jo gaon ek doosre ko warn kar sakte hain wo ek strongly connected group banate hain, aur ek tak pahunchi warning sab tak pahunchti hai. Har group ko ek point bana do; naye graph me cycle nahi hoti. Jis point me incoming edge hai use pehle wala point warn karta hai, aur incoming edges ke ulte chalte hue hum hamesha aise point par rukte hain jisme koi nahi. To sirf wahi shuruaati points matter karte hain. Radio wala shuruaati point ho gaya. Baaki har ek ko ek phone chahiye, uske sabse saste gaon par. Apne stack wala Tarjan bina gehri recursion ke groups nikaal deta hai.

## Code likho

Input padho, `warningPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-satellite-phones-for-fl-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: har bina incoming relay wale gaon ko hi shuruaat maanna. Poora loop jisme bahar se relay nahi aata, wo bhi shuruaat hai.

**One-way network me sirf un groups ko haath se dena padta hai jinme kuch andar nahi aata.**
