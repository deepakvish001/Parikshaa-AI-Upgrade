## Samasya

**Kai displays ko khabar is tarah bhejo ki har ek ek hi baar sune, aur sirf un maange hue parts ke baare mein jo sach mein badle.**

```text
Input                        Output
8                            2 roof[wind=5]
tape roof                    1
screen hall                  2 roof[wind=7]
subscribe roof 1 wind        temp=30 wind=7
subscribe hall 2 temp wind
measure 2 wind 5 rain 1
measure 1 temp 30
measure 1 wind 7
show hall
```

Wind dono displays tak jaata hai, temp sirf hall tak. Rain naapa gaya, par kisi display ne use nahi maanga.

## Samasya samjho

- "Badla" ye sawaal station ki apni yaad se hai, jisme pichhli readings hain.
- "Maanga" station aur display ke jode ki baat hai, isliye har display ke saath ek set hai.
- Ek naap ek event hai: display ko ek `update`, chahe kitne bhi parts badle hon.

> **Note:** Observer ke do style hain. Pull mein display ko bas "kuch naya hai" sunai deta hai aur wo khud poochta hai. Yahan push hai: khabar call ke saath aati hai.

## Hal tak pahuncho

### Example 1: cricket ground ke do boards

Board ek runs maangta hai, board do runs aur overs. Runs 10 aur overs 2 naape gaye: ek ko runs milte hain, do ko overs aur runs. Phir runs 10 aur overs 3: board ek ko koi call nahi, aur board do ko sirf overs.

**Kyun ye example?** Doosri naap mein ek aisa part hai jo maanga gaya hai par badla nahi.

### Brute force

Saari readings sab displays ko bhejo. Tab har display ko purani values rakhni aur milani padti hain, aur uske liye kuch na badle tab bhi use call milta hai.

### Optimal

`measure` pehle readings ko rakhi hui values se milata hai aur badlaavon ki sorted list banata hai. Phir values rakhta hai. Uske baad displays par chalta hai aur un badlaavon se nayi list banata hai jo us display ke set mein hain. List khaali ho to koi call nahi.

```text
  Station -- set of parts each -->  «interface»
  subscribe              0..*        Display
  unsubscribe                     update(changes) ---> Change
  measure                          ^          ^       part, value
                                   |          |
                                Screen       Tape
                                lines      (the program's)
```

## Code likho

Ek `Station` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d · k + k log k) for a measurement of k parts hai aur extra space O(d · p) hai.

Aam galti: Jo tumhara hai wo de dena, ya jo mila hai wahi rakh lena. Do displays ek list baantein to pehla use doosre ke liye bigaad sakta hai. Station caller ka map hi rakh le to uski yaad peeth peeche badal jaati hai.

**Badlaav ek baar nikalo, har sunne wale ke liye chuno, aur har ek ko apni copy do.**
