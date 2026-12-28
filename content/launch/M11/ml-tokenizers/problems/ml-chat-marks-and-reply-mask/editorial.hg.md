## Samasya

**Chat ko ids aur loss mask mein badlo, aur jo naye turns fit hon unhe rakho.**

```text
Input                          Output
1                              29
3 40                           256 258 80 111 108 105 116 101 257 256 259 80 97 114 99 101 108 63 257 256 260 73 110 32 80 117 110 101 257
S 6 80 111 108 105 116 101     00000000000000000000011111111
U 7 80 97 114 99 101 108 63
A 7 73 110 32 80 117 110 101
```

Sizes 9, 10 aur 10 ka jod 29 hai, 40 se kam, isliye saare turns rehte hain. Mask reply ke 7 bytes aur uske end mark par 1 hai.

## Samasya samjho

- Reply ka end mark bhi train hota hai: uske bina model rukna kabhi nahi seekhta.
- Open reply 2 ids leta hai, aur ye turns chunne se pehle dena padta hai.
- System turn rehta hai, par akela wo chat nahi hai.

> **Note:** Agar type kiya text mark ban sakta, to user apna turn khud band karke jhootha system turn likh deta. Text ko alag encode karna ye darwaza band kar deta hai.

## Hal tak pahuncho

### Example 1: limit 30 wali chat

System text 4 bytes ka hai, size 7. Open reply 2 leta hai: 9 lag gaye. Sabse naya sawaal 5 bytes ka, size 8: 17. Usse pehle ka reply 10 bytes ka, size 13: 30, abhi andar hai, par patti reply se shuru nahi ho sakti. Uska sawaal 6 bytes ka, size 9: 39, zyada lamba. Isliye sirf naya sawaal bachta hai aur patti mein 17 ids hain.

**Kyun ye example?** Yahan ek turn fit hota hai, phir bhi use jaana padta hai.

### Brute force

Har mumkin shuruaat ke liye poori patti banao. 20,000 turns aur 100,000 letters par ye ek billion steps tak jaata hai.

### Optimal

Chunne ke liye sizes kaafi hain. System turn aur open reply ka hisaab pehle do. Sabse naye turn se peeche chalo, sizes jodo, aur har wo user turn yaad rakho jahan jod fit hai. Aakhri yaad kiya hua hi sabse purani allowed shuruaat hai. Phir tukde ek baar jodo, saath mein mask.

## Code likho

Input padho, `chat_ids` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(B + k) hai aur extra space O(B) hai.

Aam galti: Characters ginna. Hindi ka ek letter 3 bytes leta hai, isliye patti bina kisi warning ke limit paar kar jaati hai.

**Marks program se aate hain, bytes logon se, aur dono kabhi nahi milte.**
