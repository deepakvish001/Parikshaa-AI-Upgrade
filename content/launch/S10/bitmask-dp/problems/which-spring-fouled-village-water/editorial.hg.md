## Samasya

**Wo sabse kam paisa batao jisse ganda jharna hamesha pakda jaye, ya batao ki ye ho hi nahi sakta.**

```text
Input     Output
3 2       4
3 2 110
1 1 100
```

Sirf jharne 1 ka test dono jawab me 1 rupaya leta hai. No aane par jharne 2 aur 3 bachte hain, aur doosra test unhe zyada se zyada 3 me suljha deta hai. To 4 hamesha kaafi hai.

## Samasya samjho

- Test matlab jharno ka ek group, jisme yes ka ek daam aur no ka ek daam hai.
- Agla test pehle ke jawabon par nirbhar ho sakta hai, to plan ek tree hai.
- Plan ka kharcha uski sabse mehengi branch hai, average nahi.

> **Note:** Har branch apna daam deti hai. Test ka bada daam buri branch me jod doge to jawab zarurat se bada aayega.

## Hal tak pahuncho

### Example 1: sasta no, mehenga yes

3 jharne lo aur akele-akele tests, jinme yes 40 ka aur no 1 ka hai. Jharna 1 test karo: yes par 40 me khatam. No par 1 rupaya dekar jharne 2 aur 3 bachte hain. Jharna 2 test karo: yes 1 + 40, no 1 + 1. Sabse bura case 41 hai, aur koi plan ek yes se kam me nahi chal sakta.

**Kyun ye example?** Isse dikhta hai ki test ki dono branches ka daam alag-alag lagana zaroori hai.

### Brute force

Har test ko pehle aazmao aur dono sides ko recursion se dobara solve karo. Wahi suspect set baar-baar solve hota hai, aur 16 jharno par ye khatam nahi hota.

### Optimal

Kitne bhi jawab aa jayein, bas ek baat matter karti hai: kaun se jharne abhi bhi gande ho sakte hain. Ye ek set hai, aise zyada se zyada 65536 sets hain. Group t wala test set S ko S AND t aur baaki me baant ta hai. Wo tabhi kaam ka hai jab dono part khaali na hon. Uska kharcha max(a + cost[yes part], b + cost[no part]) hai, aur cost[S] sabse chhoti aisi value hai. Dono parts S se chhote hain, to mask 1 se upar jaana sahi kram hai.

## Code likho

Input padho, `cheapestSearch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:which-spring-fouled-village-wa-run]]

Time complexity O(2^n · m) hai aur extra space O(2^n) hai.

Aam galti: wo test chunna jo set ko aadha kare. Alag daam hone par tedha split aksar sasta hota hai.

**Jab jawab suspects ko kam karte hain, to suspects ka set hi poori memory hai.**
