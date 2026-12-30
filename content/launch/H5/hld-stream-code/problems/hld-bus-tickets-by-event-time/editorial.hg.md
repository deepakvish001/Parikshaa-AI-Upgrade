## Samasya

**Bikri ko us window me gino jisme wo hui, aur tay karo ki ginti kab hamesha ke liye di ja sakti hai.**

```text
Input         Output
9             5 final 0 5 1
2 10 3        5 final 0 7 1
sale 0 5 4    6 late
sale 1 5 12   8 final 10 5 3
sale 0 5 13
sale 1 7 8
sale 1 5 15
sale 0 5 9
close 0
close 1
```

Line 3 ke baad depot 1 sirf 12 tak pahuncha tha, isliye mark 9 tha aur window 0 ruki rahi. Isi wajah se 8 wali bikri andar aa gayi.

## Samasya samjho

- Bikri ka samay use uski window me daalta hai. Pahunchne ke pal ka koi kaam nahi.
- Mark beete samay ke baare me ek vaada hai: usse pehle ki kisi cheez ka ab intezaar nahi.
- Bada `late` zyada late bikriyan pakadta hai, par har result der se aata hai. Koi value dono nahi de sakti.

> **Note:** Ek dheemi feed saare results ko rokti hai. Uski bikri na khone ka yahi daam hai, aur isiliye khatam ho chuki feed ko close karna zaroori hai.

## Hal tak pahuncho

### Example 1: ek tez aur ek dheema depot

Windows 10 ki, `late` 2. Depot 0 50 par hai, depot 1 6 par: mark 4, kuch final nahi. Depot 1 13 bhejta hai: mark 11, aur window 0 se 10 final. Ab 9 wali bikri late hai, 10 wali nahi.

**Kyun ye example?** Saare depots ki sabse nayi bikri lete to mark 48 hota aur depot 1 ki lagbhag saari bikri mana ho jaati.

### Brute force

Saari bikri rakho aur har line ke baad sab phir se nikaalo. 2000 lines par ek line ke liye 2000 tak kadam, aur memory kabhi kam nahi hoti.

### Optimal

Har open feed ka sabse bada time aur open windows ki ginti rakho. `add` bikri ki window ke ant ko mark se milata hai. `final` har us window ko memory se nikaal kar lautata hai jiska ant mark par ya usse pehle hai. Mark kabhi peeche nahi jaata, kyunki sabse bade times sirf badhte hain aur feed close karna sirf ek value hataata hai. Isliye nikli hui window phir kabhi nahi khulti, aur purani windows ki list nahi chahiye.

## Code likho

Ek `Tickets` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(feeds + open windows) per line hai aur extra space O(feeds + open windows) hai.

Aam galti: Bikri ke apne samay ko mark se milana. Isse un windows ki bikri bhi phenk di jaati hai jo abhi kisi ko di nahi gayi, aur ginti bina kisi fayde ke kam aati hai.

**Ghatna ke samay se gino, aur sirf wahi do jise sabse dheema input ab badal nahi sakta.**
