## Samasya

**Har plug-in ko sirf wahi events sunne do jinse use matlab hai.**

```text
Input           Output
7               added
greeter asha    added
counter tally   asha hello
start           ok
save notes      ok
save letter     ok
stop            tally saved 2
stop            ok
                no
```

`asha` start par likhta hai. `tally` 2 saves chupchaap ginta hai aur stop par ginti likhta hai. Doosre stop ko aisa host milta hai jo running nahi hai.

## Samasya samjho

- `Plugin` sirf naam maangta hai, kyunki host ko sabse bas itna hi chahiye.
- Hook ek role hai. Plug-in ek, do ya teeno role nibha sakta hai.
- Jo pehle start hua wo aakhir mein stop hota hai, taaki baad wale plug-ins pehle walon ko tab tak istemal kar sakein.

> **Note:** Role poochna aur class poochna ek baat nahi hai. Purane role wali nayi class turant chalti hai.

## Hal tak pahuncho

### Example 1: ek door aur ek mirror wala editor

`d` naam ka `Door` aur `m` naam ka `Mirror` add hote hain. Start `d opened` likhta hai. `poem` save karne par `m copied poem` aata hai. Stop `d closed` likhta hai, aur `m` ko iska pata bhi nahi chalta.

**Kyun ye example?** Dono mein se kisi ke paas ek bhi khaali method nahi hai.

### Brute force

Teen khaali hooks wali ek base class. Host chhota rehta hai, par bahar ke plug-in ko us class ka bachcha banna padta hai. Chautha hook aaya to wo class badalti hai jis par sab tike hain.

### Optimal

Har hook ko uska interface do. `add` mein host plug-in ko uske har role ki list mein daalta hai. Phir event sirf ek list par chalta hai, aur role ka sawaal dobara nahi uthta. Host running ho to naye plug-in ka start hook usi waqt call hota hai.

```text
 PluginHost                 «interface» Plugin: name()
 add, start, save, stop       all four plug-ins have it
   |
   |-- starts 0..* --> «interface» StartHook: onStart()
   |                      ^ Greeter, Door
   |-- saves  0..* --> «interface» SaveHook:  onSave(file)
   |                      ^ SaveCounter, Mirror
   +-- stops  0..* --> «interface» StopHook:  onStop()
                          ^ SaveCounter, Door
```

## Code likho

Ek `PluginHost` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h) for an event, h listeners of that hook hai aur extra space O(p) hai.

Aam galti: Role ki jaanch ko `else if` se jodna. `SaveCounter` do role nibhata hai, isliye wo save list mein jaata aur stop kabhi nahi sunta.

**Logon ko wahi sunne do jo unhe chahiye, wo sab nahi jo tum bol sakte ho.**
