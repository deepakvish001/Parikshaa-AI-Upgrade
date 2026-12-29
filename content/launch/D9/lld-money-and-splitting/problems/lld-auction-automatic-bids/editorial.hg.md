## Samasya

**Aisi auctions chalao jinme house logon ke liye bid karta hai, aur bidding, time aur messages ko alag rakho.**

```text
Input                        Output
10 5                         ok
open pot 80 100 30 flat 10   ok
bid pot bina 100             110
next pot                     outbid pot bina 110
auto pot anil 150            ok
bid pot chand 115            low
price pot                    110
leader pot                   anil
time 30                      closed
bid pot chand 200            sold pot anil 110
close                        1
```

bina 100 ke saath leader hai. anil ki limit 150 hai, par 110 kaafi hai, isliye price 110 hai. Minute 30 ke baad koi bid nahi ginti, aur 110 reserve se upar hai.

## Samasya samjho

- Limit ek ijaazat hai, bid nahi. Bid hamesha `next` ki hi hoti hai.
- `next` us pal ke price par depend karta hai, isliye rule se har baar poocho.
- End ek auction ki apni baat hai jo badal sakti hai; clock house ki hai.

> **Note:** Clock aur watcher bahar se diye jaate hain. Isliye test time set kar sakta hai aur messages padh sakta hai.

## Hal tak pahuncho

### Example 1: cricket bat, step 5

Start 20. anil limit 40 rakhta hai aur 20 par leader hai. bina 33 rakhti hai: bina ke liye 25, anil ke liye 30, aur bina ko 35 chahiye hota. anil pehle bhi leader tha aur ab bhi hai, isliye kisi ko message nahi jaata.

**Kyun ye example?** Ek hi call mein do baar price badhta hai, aur phir bhi koi message nahi hai.

### Brute force

Prices, limits, ends aur leaders ek class ke maps mein rakho. Har method time dekhta hai, bid karta hai aur print karta hai. `bid` aur `autoBid` ek doosre ko dohraate hain, aur ek ka badlaav doosre mein bhool jaate hain.

### Optimal

`Auction` ke paas bidding ke rules hain aur wo ek hi sawaal dohraati hai: agla jawab kaun dega? `AuctionHouse` har badlaav ko ek hi frame mein rakhta hai: clock dekho, leader yaad rakho, auction ko kaam karne do, phir message bhejo aur end badlo. `bid` aur `autoBid` dono isi se guzarte hain.

```text
  «interface» Clock <------ AuctionHouse ------> «interface» Watcher
       now()             open, bid, autoBid         outbid, sold,
                         stop, closeEnded, ...      unsold
                                | 0..*
                                v
                             Auction ----------> «interface» StepRule
                       price, leader, end           step(price)
                       line of (name, limit)         ^        ^
                       bid, autoBid, stop        FlatStep  PercentStep
                                                  (both the program's)
```

## Code likho

Ek `AuctionHouse` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r · b) for a call with r raises and b bidders in the line hai aur extra space O(n) hai.

Aam galti: Jawabon ke loop ke andar watcher ko call karna. Tab logon ko outbid ka message milta hai jabki call khatam hone par wo phir se leader hain.

**Pehle badlaav poora karo, phir doosron ko batao.**
