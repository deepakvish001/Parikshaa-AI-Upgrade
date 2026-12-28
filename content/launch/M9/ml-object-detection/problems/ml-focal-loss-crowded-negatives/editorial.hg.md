## Samasya

**Kachche logits se focal loss nikaalo, aur ye bhi ki uska aur plain loss ka kitna hissa aasaan negatives se aata hai.**

```text
Input            Output
1                1.429192 0.012837 0.111344
3 2 0.25 2 0.3
0 -2
-1 3
2 0
1 0
0 -1
0 0
```

Do aasaan negatives plain loss mein 0.127 aur 0.313 dete hain. Focal factor unhe kareeb 0.014 aur 0.072 se multiply karta hai, isliye unka hissa lagbhag gayab ho jaata hai.

## Samasya samjho

- Ignore wali entry kisi sum ya ginti mein nahi hai.
- Loss ko cars ki ginti se divide karte hain, kam se kam 1.
- Entry tabhi aasaan hai jab p line se sach mein chhota ho.

> **Note:** Saari entries se divide karne par loss is par tika hota ki photo mein sadak ke kitne tukde hain.

## Hal tak pahuncho

### Example 1: ek car, hazaar tukde

p = 0.01 wale hazaar sadak ke tukde kareeb 0.01 har ek dete hain, kul 10. Ek chhooti hui car, p = 0.1, 2.3 deti hai. Gamma 2 par ek tukda 0.0001 guna 0.01 deta hai, kul 0.001, aur car 0.81 guna 2.3, kareeb 1.9.

**Kyun ye example?** Wahi photo "zyadatar sadak" se "zyadatar car" ban jaati hai.

### Brute force

Entries par ek ek karke jao aur logit ka sign dekhkar surakshit formula chuno. Sahi hai, bas bahut saari photos par dheema.

### Optimal

Jahan target 0 hai wahan logit ka sign palto aur use m kaho. Ab har entry positive jaisi dikhti hai: p_t, m ka sigmoid hai. Plain loss 1 + exp(-m) ka log hai, jo `logaddexp(0, -m)` bina overflow ke deta hai. Factor 1 - p_t, -m ka sigmoid hai; ulte sign ke plain loss ke minus ka exp lekar mil jaata hai. Ignore wali entries mask karo, phir sum lo.

## Code likho

Input padho, `focal_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(A C) hai aur extra space O(A C) hai.

Aam galti: Pehle p nikaalna aur phir uska log lena. Logit -1000 par probability 0 ho jaati hai aur loss infinite.

**Aakhri step tak logits ke saath raho, aur aasaan walon ko chup rehne do.**
