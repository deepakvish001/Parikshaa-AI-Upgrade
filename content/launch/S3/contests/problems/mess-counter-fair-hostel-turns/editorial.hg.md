## Samasya

**Counter ko chalao aur batao ki har student ko kis minute par plate milti hai.**

```text
Input   Output
6       0 4 5 1 2 3
0 1
0 1
0 1
0 2
1 3
2 4
```

Pehli plate hostel 1 ko milti hai, phir jinko koi plate nahi mili wo pehle aate hain, to students 4, 5 aur 6 hostel 1 ke baaki logon se pehle khate hain.

## Samasya samjho

- Ek minute me ek plate, aur minute `t` par aane wale minute `t` par hi kha sakte hain.
- Plate ginti hostel ki hai aur kabhi reset nahi hoti.
- Arrival time `10^9` tak ja sakta hai.

> **Note:** Hostel ki key tabhi badalti hai jab us hostel ko plate milti hai.

## Hal tak pahuncho

### Example 1: der se aane wala naya hostel

Hostel 1 ke students 1 aur 2 minute 0 par aate hain, aur hostel 2 ka student 3 minute 1 par. Student 1 minute 0 par khata hai. Minute 1 par hostel 2 ke paas 0 plates hain aur hostel 1 ke paas zyada, to student 3 khata hai. Student 2 minute 2 par khata hai.

**Kyun ye example?** Naya student zyada der se khade student se aage nikal jaata hai, kyunki niyam hostel dekhta hai.

### Brute force

Har plate se pehle intezaar wale har hostel ko dekho. 50000 hostels ke saath ye ek billion se zyada steps hain.

### Optimal

Har hostel ki queue rakho aur ek priority queue jisme har non-empty hostel ka pair (plates, pehla student) ho. Abhi ke minute ke arrivals jodo, sabse chhota pair nikaalo, us student ko plate do, ginti badhao, aur queue khaali na ho to hostel wapas daalo. Naye students queue ke peeche judte hain, to priority queue ki koi entry purani nahi padti. Koi na ho to agle arrival par kood jao.

## Code likho

Input padho, `serveMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mess-counter-fair-hostel-turns-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: time ko ek ek minute chalana, ya queue khaali hone par hostel ki ginti bhool jaana.

**Priority queue me logon ko nahi, groups ko daalo.**
