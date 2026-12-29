## Samasya

**Power, memory, disk aur CPU ko `boot()` ke peeche chhupao, aur jo pehle fail ho wahin ruk jao.**

```text
Input         Output
6             lab1 power on
pc lab1 256   lab1 memory check
disk 1 mint   lab1 disk read 0
boot          lab1 disk read 1
boot          lab1 cpu run mint 512
shutdown      ready
shutdown      already
              lab1 cpu halt
              lab1 power off
              off
              refused
```

Main sector khaali hai, isliye system spare se milta hai. Doosra boot computer ko chalta hua paata hai. Ek shutdown chalta hai, agla refuse hota hai.

## Samasya samjho

- Ek part ka jawab agle mein jaata hai: system aur MB CPU ko diye jaate hain.
- Caller ko sector ya MB kabhi nahi dikhte, sirf ek shabd.
- Power ke baad fail ho to ek kadam aur chahiye: power band karni hai.

> **Note:** Kram facade ki jaankari ka hissa hai, aur wapas aane ka raasta bhi.

## Hal tak pahuncho

### Example 1: lab ka computer jisme nayi disk hai

Use 256 MB chahiye aur 512 hain. Pehla boot sector 0 aur 1 padhta hai, kuch nahi milta, power band karta hai aur `no-disk` kehta hai. Koi sector 0 mein system rakhta hai. Agla boot sirf wahi sector padhta hai, use chalata hai aur `ready` kehta hai.

**Kyun ye example?** Wahi call pehle fail hoti hai aur baad mein chalti hai, kyunki wo har baar parts se poochti hai.

### Brute force

Har part ko call karo, jawab rakho aur unme pehla kharab dhoondho. Shabd sahi aate hain, par kam memory wale computer par bhi disk padhi jaati hai. Asli parts mein aisi call nuksaan kar sakti hai.

### Optimal

`boot()` power aur pehle se chalne ki baat dekhta hai. Ek private method memory, disk aur CPU se guzarta hai aur pehle kharab jawab par return karta hai. Uska shabd ek hi jagah wapas aata hai, jahan `ready` na hone par power band hoti hai. Naya part matlab private method mein ek aur kadam.

```text
  program -- boot(), shutDown() --> Computer (need, running)
                                      |
          1 on        2 check         | 3 read 0, maybe 1    4 run
        +-------------+---------------+----------+-------------+
        v             v                          v             v
      Power         Memory                     Disk           Cpu
      turnOn        check                      read           run
      turnOff                                                 halt

  a failure at 2, 3 or 4:  no later part, Power.turnOff()
```

## Code likho

Ek `Computer` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a boot hai aur extra space O(1) hai.

Aam galti: Failure ke har `return` se pehle `turnOff()` likhna. Aaj chalta hai, par agla part jodne wala ise bhool jaayega. Doosra jaal hai pichhle boot ka system field mein rakhna.

**Pehli failure par nikal jao, aur safai ek hi jagah karo.**
