## Samasya

**Har read ke liye aisa zinda replica dhoondho jiske paas padhne wale ki apni aakhri entry pakka ho, aur reads barabar baanto.**

```text
Input           Output
11              asha primary
2 20            binu replica 1
report 0 1 0    asha replica 2
report 0 2 0    binu replica 1
write 1 asha    asha replica 2
read 2 asha
read 2 binu
report 3 2 1
read 4 asha
read 5 binu
report 10 1 1
read 11 asha
```

`asha` entry 1 likhti hai, aur jab tak koi replica 1 na bataye, use sirf primary dikha sakta hai. `binu` ne kuch nahi likha, use wahan kabhi nahi bhejte.

## Samasya samjho

- Dukaan ko apni aakhri entry chahiye, sabki sabse nayi entry nahi.
- Number batata hai ki replica kahan tak copy kar chuka hai. Wo sirf badh sakta hai.
- Message ka samay batata hai ki replica zinda tha. Ye alag baat hai.

> **Note:** Router utna hi jaanta hai jitna bataya gaya. Replica shayad aage nikal chuka ho; usse koi nuksaan nahi.

## Hal tak pahuncho

### Example 1: der se aaya message

`quiet` 4 lo. `asha` entry 1 likhti hai. Replica 1 samay 1 par 1 batata hai, aur samay 5 par 0 wala purana message aata hai. 9 par `asha` ka read phir bhi replica 1 par jaata hai: uske paas entry 1 hai, aur use 4 seconds pehle suna tha. 10 par wo zyada der se chup hai.

**Kyun ye example?** Ek hi message entries ki purani khabar aur zinda hone ki achhi khabar ho sakta hai. Do variables dono ko sambhaalte hain.

### Brute force

Har read par ab tak ki saari lines dekho. 2000 lines par ek read ke liye hazaaron kadam.

### Optimal

Har dukaan ka aakhri number rakho. Har replica ka sabse bada number, aakhri message ka samay aur reads ki ginti rakho. Read replicas ko ek baar dekhta hai, chup aur peeche wale chhodta hai, aur sabse kam use hua leta hai. Is tulna me strict `<` barabari par chhote number ko jitata hai.

## Code likho

Ek `Router` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per read, O(1) for the other calls hai aur extra space O(n + shops) hai.

Aam galti: Write ke baad kuch tay seconds tak dukaan ko primary par bhejna. Lag usse lamba ho to entry phir gayab dikhti hai; chhota ho to primary bekaar me kaam karta hai. Position bilkul sahi batati hai.

**Ye poocho ki copy kahan tak pahunchi, ye nahi ki write kitni der pehle hua.**
