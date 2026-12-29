**Har din ke liye batao ki us din ke kharidaar ko refund ke liye kitne din rukna padta hai.** Agar baad me daam kabhi itna neeche nahi aata, to us din ke liye `0` likho.

Phone model ka daam `n` dinon me se har din `price[i]` hai. Din `i` par kharidne wale ko refund **baad ke us pehle din** milta hai jiska daam zyada se zyada `price[i] - c` ho, yaani kam se kam `c` rupaye kam.

Function `refundWait(price, c)` likho (Python aur C me: `refund_wait`) jo dinon ke kram me `n` intezaar lautaye.
