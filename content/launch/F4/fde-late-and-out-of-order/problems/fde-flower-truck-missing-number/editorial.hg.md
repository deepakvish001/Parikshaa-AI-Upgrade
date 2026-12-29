## Samasya

**Number wale messages kram se dikhao, missing ka intezaar karo, ek baar maango, aur ant mein uske bina aage badho.**

```text
Input
1
{"wait": 5, "give_up": 20, "events": [[0, 1], [10, 3], [12], [15], [18, 2], [20, 4]]}

Output
{"asked": [[15, [2]]], "shown": [[0, [1]], [18, [2, 3]], [20, [4]]]}
```

Sample 1 mein number 3, 10 par rakha jaata hai kyunki 2 missing hai. Box se 15 par maanga jaata hai, 2, 18 par aata hai, aur dono saath dikhte hain.

## Samasya samjho

- Har missing number ki apni ghadi hai. Wo tab shuru hoti hai jab koi bada number hole dikhata hai.
- Maangne se doosri ghadi shuru hoti hai. `give_up` wo time hai jo box ko jawab ke liye milta hai.
- Chhoda hua number baad mein aaye to ignore hota hai, kyunki kahani aage badh chuki hai.

> **Note:** Asli system mein chhode hue numbers log mein jaate hain. Koi truck roz chhodta ho to uske box ya modem ko dekhne jaana hai, aur log uska saboot hai.

## Hal tak pahuncho

### Example 1: darwaze ke neeche se ek ek karke aate chitthi ke panne

Wait 5, give up 10. Panna 1, 0 par, panna 3, 2 par. Panna 2, 2 se missing hai. 7 par tum use aawaz dekar maangte ho. 17 par uske bina panna 3 padh lete ho. Panna 2, 20 par aaye to use ek taraf rakh dete ho.

**Kyun ye example?** Teen time, 2, 7 aur 17, yahi poora tareeka hai.

### Brute force

Poora din pata ho to har number ke liye nikalo ki wo kab aaya, kab missing dikha, kab maanga gaya aur kab chhoda gaya. Wo tab dikhta hai jab wo aur saare chhote numbers nipat jaayein. Check ke liye achha, par live screen aage nahi dekh sakti.

### Optimal

Agla number, ab tak ka sabse bada, rakhe hue numbers ka set, aur time wale do dicts rakho. Naya message sirf ab tak ke sabse bade number ke upar hole khol sakta hai. Tick pehle chhodta hai, phir maangta hai, phir dikhata hai. Har number in jagahon se ek hi baar guzarta hai.

## Code likho

Ek `InOrder` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) per case in all for the numbers, and a look at the missing ones at each tick hai aur extra space O(m) hai.

Aam galti: Har message par wait phir se shuru karna. Jo truck har second bhejta hai wo limit tak kabhi nahi pahunchta, aur screen ruki rehti hai, jo asli shikayat thi.

**Har hole ki apni ghadi hai: pehle sabr, phir sawaal, phir ant.**
