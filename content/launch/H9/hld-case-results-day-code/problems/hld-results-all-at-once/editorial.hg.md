## Samasya

**Site ki apni copy se jawab tabhi do jab wo pakka wahi ho jo office is second deta.**

```text
Input               Output
11                  wait
1 10                origin
write 101 pass 10   pass
write 102 fail 10   unknown
bring 1 1           origin
ask 9 1 103
promise 1 2 15
ask 10 1 101
bring 1 2
ask 10 1 101
ask 14 1 103
ask 15 1 101
```

9 par kisi ko `wait` ke siva kuch nahi milta. 10 par site ke paas message 2 nahi hai, isliye wo pakki nahi ho sakti. Wo message aane ke baad wo promise ke 15 par khatam hone tak jawab deti hai.

## Samasya samjho

- `start` message ke pahunchne ko uske asar se alag karta hai, isliye results pehle se site par rakhe ja sakte hain.
- Numbers dikhate hain ki kuch gayab hai. Kya gayab hai, ye nahi dikha sakte.
- Promise ka ant hota hai, isliye kati hui site khud jawab dena band kar deti hai.

> **Note:** Gayab message kisi bhi roll number ka ho sakta hai. Isiliye ek gap site ke saare jawab rok deta hai.

## Hal tak pahuncho

### Example 1: beech me ek gap

Site ke paas messages 1, 2 aur 4 hain. Uske paas promises hain: `last` 2, `until` 30 aur `last` 4, `until` 50. 2 tak kuch gayab nahi, isliye wo 29 tak pakki hai. 3 aane par 4 tak kuch gayab nahi, aur wo 49 tak pakki hai.

**Kyun ye example?** Naya promise kuch der kisi kaam ka nahi tha, aur purana tab bhi tha. Dono ko rakhna padta hai.

### Brute force

Jo aaya sab rakho aur har sawaal par har promise ko har number se milao. 2000 lines par ek jawab ke liye laakhon kadam ho sakte hain.

### Optimal

Wo number rakho jahan tak kuch gayab nahi. Message aane par use jitna ho sake aage badhao. Jis promise ka `last` aa gaya, wo sabse door ke pakke second ko aage karta hai; baaki intezaar karte hain. Phir sawaal bas do samay milata hai aur ek roll number ke thode se messages dekhta hai.

## Code likho

Ek `Site` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(messages of the roll) per question hai aur extra space O(messages + promises) hai.

Aam galti: Badlaav ko message ke pahunchte hi lagu kar dena. Tab har site apne waqt par badalti hai, aur do shehron ke do dost do alag results dekhte hain. Jis site ka message kho gaya, wo hamesha purana dikhati rahegi aur use pata bhi nahi chalega.

**Badlaav pehle bhejo, batao ki wo kab se ginti me hai, aur jo copy pakki nahi use ye kehne do.**
