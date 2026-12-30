## Samasya

**Har server ko har payment ka faisla akele karne do, jabki sab milkar bank ki limit ke andar rahein.**

```text
Input         Output
11            0 sent
2 6 60        0 sent
pay 1 0       0 sent
pay 1 0       0 refused
pay 2 0       1 sent
pay 2 0       0 sent
pay 5 1       0 sent
sync 10 0 1   1 refused
pay 11 0      1 sent
pay 11 0
pay 12 1
pay 60 1
```

Dono servers ko 3 passes milte hain. Server 0 apne 3 kharch karta hai aur 1 mana karta hai. Sync me server 1 ke 2 bache passes need ke hisaab se, 5 aur 2, baante jaate hain, aur dono server 0 ko milte hain.

## Samasya samjho

- Pass 1 payment bhejne ka haq hai. Wo hamesha theek 1 server ke haath me hota hai.
- Sync passes ko idhar se udhar karta hai; naye kabhi nahi banata. Jo server maujood nahi uske passes usi ke hain, isliye koi unhe chhoo nahi sakta.
- Mana ki gayi payments bhi need me gini jaati hain, kyunki wahi dikhati hain ki bheed kahan hai.

> **Note:** Iska daam ye hai ki yahan payment mana ho sakti hai jabki kahin aur pass khaali pada hai. Zyada syncs se aisa kam hota hai.

## Hal tak pahuncho

### Example 1: kaun maujood nahi

3 servers aur `limit` 9 lo: har ek ke 3 passes. Server 0, 2 bhejta hai, phir server 1 ke saath sync karta hai jabki server 2 kata hua hai. Pool 1 + 3 = 4 hai aur needs 3 aur 1. Server 0 ko 4 × 3 // 4 = 3 milte hain, server 1 ko 1. Bheji hui 2 aur server 2 ke 3 jodkar 9 hote hain.

**Kyun ye example?** Agar ye 2 servers apni ginti se bachi 7 payments aapas me baant lete, to server 2 upar se apne 3 kharch karta, aur bank ko 12 dikhte.

### Brute force

Passes ki ek list rakho jisme maalik likhe hon, aur haath se baanto. Ye sahi hai, par iske liye sab dekhne wala ek program chahiye, jo servers ke paas nahi hai.

### Optimal

Window, passes aur aayi hui payments rakho. `allow` aur `report` me sabse pehle ghadi dekho. Report me passes aur need batao. `learn` me list se sabke hisse nikaalo, bacha hua pehle walon ko do, apna hissa lo aur payments ko 0 karo.

## Code likho

Ek `Server` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per payment, O(n) per server in a sync hai aur extra space O(1) per server hai.

Aam galti: Har server doosron ki ginti pichhle sync se yaad rakhta hai aur jod limit se kam hone tak bhejta hai. 2 syncs ke beech sabko wahi khaali jagah dikhti hai aur sab use bharte hain. Jitne zyada servers, utna bada overshoot.

**Bhejne ka haq baanto, bheje hue ki khabar nahi, aur har khamoshi me limit bani rehti hai.**
