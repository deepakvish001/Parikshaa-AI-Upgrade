## Samasya

**Remote ke har button ko ek kaam object ki tarah rakhne do.**

```text
Input          Output
6              ok
on a 1 hall    ok
off a 2 hall   ok
press a 1      ok
press a 2      no
press a 3      hall-on hall-off
diary
```

Button 1 aur 2 ek hi lamp ko on aur off karte hain. Button 3 par kuch nahi hai, isliye jawab `no` hai.

## Samasya samjho

- `Command` ek hi vaada karta hai: `run()` kaam kar dega.
- `TurnOn` apna lamp constructor se rakh leta hai, isliye `run()` ko koi argument nahi chahiye.
- `Remote` buttons ko jaanta hai. Wo na lamp jaanta hai, na volume.

> **Note:** Ye Command pattern hai: ek call, object mein lipti hui, jo abhi rakhi ja sakti hai aur baad mein chalayi.

## Hal tak pahuncho

### Example 1: school ki ghanti ka panel

Panel mein 2 button hain. Button 1 ko "ghanti bajao" milta hai, button 2 ko "hall ka lamp band karo". Abhi kuch nahi hota. 1, 1, 2 dabane par ghanti do baar bajti hai aur lamp ek baar band hota hai. Ab button 1 ko bhi "hall ka lamp band karo" de do, aur panel ka code nahi badla.

**Kyun ye example?** Isse dikhta hai ki rakhna aur chalana do alag pal hain.

### Brute force

Har button ke liye "on" jaisa word rakho aur `press` mein `if` se chuno. Har naye kaam par `Remote` phir kholna padta hai, aur program ka `Louder` to rakha hi nahi ja sakta.

### Optimal

Har kaam `run()` wali ek class hai. Har remote ka apna map number se command tak le jaata hai. `program` number dekhkar rakhta hai, `press` dhoondhkar chalata hai. Dabane wala aur kaam karne wala kabhi nahi milte, isliye dono akele badal sakte hain.

```text
   Remote ------------------> «interface» Command
   program, press     0..1        run()
   (one for each button)      ^     ^       ^
                              |     |       |
                         TurnOn  TurnOff  Louder (the program's)
                              |     |
                              v     v
                         «interface» Lamp
                             on(), off()
```

## Code likho

Ek `Remote` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a press hai aur extra space O(b) for b buttons hai.

Aam galti: Lamp ko constructor ya `program` mein hi call kar dena. Tab kaam button set karte waqt ho jaata hai, aur dabane par kuch nahi hota. Doosri galti: map class ka bana dena, jo saare remote baantte hain.

**Kaam ko object bana do, phir koi bhi use rakh kar baad mein chala sakta hai.**
