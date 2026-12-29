## Samasya

**Ek object ko ek saath purana address aur naya address banne do, ek hi card ke upar.**

```text
Input                             Output
5                                 7 station pune 411001
card asha 7,station PUNE-411001   ok
new asha                          12-b,station PUNE-411001
change asha house 12-b            12-b station pune 411001
old asha
new asha
```

House naye side se badalta hai. Purana side wahi card padhta hai, isliye uski pehli line mein `12-b` aa chuka hai.

## Samasya samjho

- `OldAddress` do lines bolta hai, `NewAddress` chaar fields. Dono ek hi cheez batate hain.
- Card par teen taraf se likha ja sakta hai: purana, naya aur haath se.
- Town mein dash ho sakte hain, isliye aakhri dash hi ginta hai.

> **Note:** Two-way adapter ke paas dono interfaces hote hain, isliye dono taraf wahi object diya ja sakta hai.

## Hal tak pahuncho

### Example 1: hostel ka form

Card par `4,hill` aur `KOCHI-682001` hai. Naya office town ko `navi-mumbai` karta hai. Adapter chaar hisse padhta hai, teesra badalta hai aur `4,hill` aur `NAVI-MUMBAI-682001` likhta hai. Ab warden paper par `5,hill` likhta hai. Agla `house()` 5 deta hai.

**Kyun ye example?** Haath ki likhai change ke baad aati hai, aur wahin rakhi hui copy galat hoti.

### Brute force

House, street, town aur pin ko fields mein rakho aur har change ke baad card par copy karo. Ye ek baat ke do record hain, aur har likhne wale ko doosra naya karna yaad rakhna padega.

### Optimal

Sirf card rakho. Ek private method uski do lines ko kholta hai, aur saare padhne wale usi ko use karte hain. `change` field aur pin check karta hai, ek hissa badalta hai aur `setLines` ek baar call karta hai. Use sirf `OldAddress` chahiye, isliye wo doosre adapter par bhi khada ho sakta hai.

```text
   old office ---> «interface»        «interface» <--- new office
                    OldAddress         NewAddress
                    line1, line2       house, street, town
                    setLines           pin, change
                    ^       ^            ^
                    |       |            |
             PaperCard     TwoWayAddress-+
                    ^            |
                    +------------+  holds one OldAddress
```

## Code likho

Ek `TwoWayAddress` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(1) hai.

Aam galti: Lines ko constructor mein hi khol lena. Ek taraf ke saare tests pass hote hain, aur doosri taraf ki pehli likhai kho jaati hai.

**Jab do taraf ek hi baat share karen, use translate karo, copy mat karo.**
