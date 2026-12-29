## Samasya

**Aisa router banao jo alerts bheje bina ye jaane ki koi channel kya hai.**

```text
Input                        Output
4                            ok
sms ravi 98100 9             ok
mail desk desk_box ops       ok
pager night 500 3            98100: "water pum"
alert 4 water pump stopped   desk_box: "[ops] water pump stopped"
                             500: "L4 water pump stopped"
                             took ravi desk night
```

Phone ko pehle nau characters milte hain, mailbox ko tag, pager ko level. Level 4 pager ke 3 se upar hai, isliye teeno naam wapas aate hain.

## Samasya samjho

- `deliver` batata hai ki channel ne alert liya ya nahi; mana karna error nahi hai.
- Jodne ka kram hi bhejne ka aur return hue naamon ka kram hai.
- Digest apne alerts ginta hai, isliye channel se do baar poochhne par ginti galat ho jaati hai.

> **Note:** Ek class ko doosri ke baare mein jo jaanna padta hai use coupling kehte hain; yahan wo ek method tak simat jaata hai.

## Hal tak pahuncho

### Example 1: do phone aur ek pager

Phone A 3 characters leta hai, pager level 7 se shuru hota hai, phone B 6 leta hai. Level 5 par `fire near gate` ke liye A `fir` post karta hai, pager mana karta hai, B `fire n` post karta hai. Naam A aur B hain.

**Kyun ye example?** Ek kism ke do channels aur beech mein ek inkaar, yahi purana router nahi kar pata tha.

### Brute force

`OldRouter` ko phones ki ek list, mailboxes ki ek, pagers ki ek do. Zyada channels aa jaate hain, par jodne ka kram kho jaata hai, aur nayi kism ko naye fields, naya setter aur naya loop chahiye.

### Optimal

Har setting us class mein le jao jo use istemal karti hai. Phir router ke paas sirf naam aur channels hain, aur `send` bas `deliver` par ek loop hai. Nayi kism ka channel ek nayi class hai, aur router nahi badalta.

```text
                       «interface»
  AlertRouter  0..*     Channel
  attach      ------>  deliver(level, text)
  detach                  ^    ^    ^    ^
  send                    |    |    |    |
                 SmsChannel    |    |    DigestChannel
                 phone, most   |    |    (the program's)
                     MailChannel    PagerChannel
                     address, tag   number, least
                          |
                          v   every channel holds its Wire
                    «interface» Wire: post(to, text)
```

## Code likho

Ek `AlertRouter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c) for an alert to c channels hai aur extra space O(c) hai.

Aam galti: Classes likhna aur phir `send` mein `isinstance` poochna. Settings to chali gayi, par router ab bhi har kism ko jaanta hai, aur bahar ki kism chhoot jaati hai.

**Jo setting istemal karta hai, setting usi ki honi chahiye.**
