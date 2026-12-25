## Samasya

**Patients ko order mein bulaate hue calls wapas kaise lein, taaza pehle?**

```text
Input           Output
5               om
arrive lata 2   om
arrive om 7     om
serve
undo
serve
```

om ka danger 7 hai, to wo bulaaya jaata hai, `undo` se lautta hai, aur phir bulaaya jaata hai.

## Samasya samjho

- Agla kaun hai ye danger aur arrival se tay hota hai; kaunsi call wapas leni hai ye sirf calls ke order se.
- Lauta hua patient purana arrival time rakhta hai.

> **Note:** koi wait na kar raha ho to `serve` call nahi hai aur wapas nahi li ja sakti.

## Hal tak pahuncho

### Example 1: purani jagah

ed danger 3 ke saath aata hai aur bulaaya jaata hai. Phir fay danger 3 ke saath aati hai. Clerk `undo` kehta hai: ed arrival number 1 ke saath phir wait karta hai, jabki fay ka number 2 hai. Agla `serve` ed deta hai.

**Kyun ye example?** ed ko naye arrival ki tarah jodte to fay galat tareeke se pehle jaati.

### Brute force

Wait karne walon ko list mein rakho aur har serve par poori list dhoondo. 40000 wait karne walon par ye bahut slow hai.

### Optimal

Do containers lo. `PriorityQueue` wait karne walon ko rakhti hai, danger reversed aur phir ek baar diye gaye arrival number se. `ArrayDeque` bulaaye gaye patient objects rakhti hai. `serve` queue se poll karke object stack par push karta hai. `undo` stack ka top lekar wahi object wapas offer karta hai, to uski keys, aur isliye jagah, pehle jaisi rehti hai. Khaali hone par `ArrayDeque.poll` aur `PriorityQueue.poll` dono `null` dete hain, to dono `none` cases bina alag test ke ho jaate hain.

## Code likho

Ek `Counter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: calls ko `offer` se record karna, jo tail par jodta hai, aur phir head se lena: taaza ki jagah sabse purani call lautti hai.

**Heap batata hai "agla kaun", stack batata hai "maine aakhri kya kiya".**
