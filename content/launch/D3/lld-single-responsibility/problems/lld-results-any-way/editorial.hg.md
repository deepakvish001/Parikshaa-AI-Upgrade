## Samasya

**Student ko marks rakhne do aur office ko kitne bhi raaston se bhejne do.**

```text
Input                Output
6                    sms: asha 72 pass
mark asha maths 80   mail: asha 72 pass
mark asha hindi 65   sent 2
way day sms 5        72
way day mail 5
send day asha
average asha
```

145 ko 2 se baant kar neeche round karo to 72. Day office ki list mein do raaste hain, dono pahunchate hain, isliye office 2 deta hai.

## Samasya samjho

- `Student` marks ke sawaalon ke jawab deta hai. Use phone kabhi nahi dikhta.
- `Way` ek vaada hai: jo `deliver` kar sake wo list mein aa sakta hai.
- Mana karna bhi ek jawab hai, round ka ant nahi.

> **Note:** Data aur bhejna alag wajah se badalte hain, isliye alag classes mein rehte hain.

## Hal tak pahuncho

### Example 1: coaching class ka phone aur deewar

Phone mein ek bhi text nahi bacha, deewar sab le leti hai. Neha ke 40 aur 50 hain, isliye text `neha 45 pass` hai. Phone mana karta hai, deewar pahunchati hai, aur office 1 deta hai.

**Kyun ye example?** Mana karne wala raasta pehle khada hai, phir bhi deewar ko text milta hai.

### Brute force

`Student` ko har raaste ka method do: `sendSms`, `sendMail`, `sendBoard`. Likhna jaldi ho jaata hai. Par jald hi marks wali class phone ki limit aur board jaanne lagti hai, aur har naya raasta use phir kholta hai.

### Optimal

`Student` marks ko subject ke map mein rakhta hai. `ResultOffice` `Way` objects ki list rakhta hai. `send` student se teen sawaal poochta hai, text ek baar banata hai aur poori list par chalta hai, `true` jawab ginte hue. Naya raasta bahar ek nayi class hai; tumhari dono band rehti hain.

```text
  Student                                «interface»
  name, addMark  <------ ResultOffice ------> Way
  average, passed  asks  addWay, send   0..*  deliver(text)
                                               ^
                                               |
                                    LimitedWay (the program's)
```

## Code likho

Ek `ResultOffice` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s + w) for a send, s subjects and w ways hai aur extra space O(s + w) hai.

Aam galti: Pehle `false` par ruk jaana, jaise ek ke mana karne se sab khatam ho gaya. Raaste ek doosre se azaad hain, isliye har ek ki baari aati hai.

**Jo class data rakhti hai use nahi pata hona chahiye ki data kaise safar karta hai.**
