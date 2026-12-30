## Samasya

**Accounts ke beech paisa aise bhejo ki saare balance ka jod hamesha 0 rahe, har request ek hi baar gine, aur koi bhi beeta din samjhaya ja sake.**

```text
Input                     Output
9                         p1 done
1000 20                   p2 done
pay p1 1 bank asha 1000   p2 done
pay p2 1 asha ravi 250    r1 done
pay p2 1 asha ravi 250    ravi 147
refund r1 2 p2 100        asha 0 p1:+1000 p2:-250
balance ravi              asha 750 r1:+100
page asha 1               total 0
page asha 2
check
```

`p2` `asha` se 250 leta hai: 245 `ravi` ko aur 5 `market` ko. Dobara aane par uski key kharch ho chuki hai. 100 ka refund 98 `ravi` se aur 2 `market` se leta hai.

## Samasya samjho

- Har move changes ki ek list hai jinka jod 0 hai.
- Refund ek nayi move hai. Purani payment kabhi badli ya hatayi nahi jaati.
- Key tabhi kharch hoti hai jab paisa hila ho.

> **Note:** Limit sirf payments ginti hai, isliye usi din ka refund nayi jagah nahi banata.

## Hal tak pahuncho

### Example 1: fee jo hisson me lautti hai

40 ki payment par fee 3 hai. 15 ke refund ke baad market ne kul 3 * 15 // 40 = 1 lautaya hona chahiye. 15 aur ke baad 3 * 30 // 40 = 2, isliye wo 1 deta hai. Aakhri 10 se jod 3 hota hai, isliye wo phir 1 deta hai.

**Kyun ye example?** Har hisse ko alag round karo to 1, 1 aur 0 milta hai. Market ke paas ek paisa reh jaata jo dukaandar ka hai.

### Brute force

Ho chuki requests rakho aur har sawaal par sab jodo. 3000 lines par ye chal jaata hai; saalon ki entries wale account par bahut dheema hoga.

### Optimal

Likhne ka kaam ek hi method kare. Wo key aur saare changes leta hai, har account me ek entry uske baad ke balance ke saath jodta hai, aur store kiya balance badalta hai. Asli system me ye ek database transaction hai. Entries sach hain. Balance se pehli screen tez khulti hai, aur har entry ke balance se `page` din ka start binary search se dhoondh leta hai.

## Code likho

Ek `Ledger` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a request and a balance, O(log n) and the day's lines for a page hai aur extra space O(n) entries hai.

Aam galti: Balance ko kai jagah badalna. Kabhi na kabhi ek jagah ek taraf bhool jaati hai, jaise refund poora amount lauta de par market se fee koi wapas na le.

**Aisi entries likho jinka jod 0 ho, aur har balance unhi se nikle.**
