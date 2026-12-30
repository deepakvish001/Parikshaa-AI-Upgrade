**Gaon ki dairy ke liye ek class `SlipIds` likho: wo aisi slip ids banaye jo time ke hisaab se sort hon aur jinme shard number bhi ho, id se uske hisse wapas nikaale, aur ek shard ki slips page by page de.**

Slips `shards` shards par bati hain, jinke number 0 se shuru hote hain. Ek kisaan ki saari slips shard `farmer % shards` par jaati hain. Sabse upar ke bits se sabse neeche tak id ye hai: `time` seconds me, shard jo `shard_bits` bits me hai, sequence number jo `seq_bits` bits me hai.

Program ek `SlipIds(shards, shard_bits, seq_bits)` banata hai.

- `make(time, farmer)` nayi slip ki id lautata hai. Sequence number un ids ki ginti hai jo pehle **usi time aur usi shard** ke saath bani hain. Agar saare `2^seq_bits` lag chuke hain, `None` lautao; aisi slip kahin nahi gini jaati. Slips **time ke kisi bhi order me** aa sakti hain, kyunki kuch centre apni slips ghanton baad bhejte hain.
- `read(id)` kisi bhi id ka tuple `(time, shard, seq)` lautata hai.
- `page(store, shard, start, end, count, after)` is shard ki un ids ki list lautata hai jinka samay `start` se `end` tak hai, dono shaamil, sabse chhoti pehle, zyada se zyada `count`. Jab `after` `None` nahi hai, list me sirf `after` se badi ids aati hain; `after` koi bhi number ho sakta hai.

Program har id ko uske shard me rakhta hai. `page` me un tak sirf `store.scan(shard, low, high, count)` se pahuncho: shard ki `low` se `high` tak ki ids, dono shaamil, sabse chhoti pehle, zyada se zyada `count`. `low > high` ho to wo khaali list deta hai. **Store se sirf wahi rows mangao jo tum lautaoge**: program print karta hai ki store ne kitni rows di.

**Java, C++ aur JavaScript me.**

- Java aur C++: ids aur times `long` (`long long`) hain. `read` `Parts` lautata hai, jisme isi order me `time`, `shard` aur `seq` hain.
- `None` ki jagah, `make` use lautaye ya wo `after` me aaye, Java (type `Long`) aur JavaScript me `null` hai, aur C++ me `nullopt` (type `optional<long long>`).
- JavaScript: ids 2^53 se aage jaati hain, isliye yahan **har** number `BigInt` (`5n`) hai: jo constructor aur methods ko milta hai, jo wo lautate hain, aur jo `store.scan` ko milta hai, `count` bhi. `read` array `[time, shard, seq]` lautata hai.
- `shard_bits` aur `seq_bits` ke naam `shardBits` aur `seqBits` hain.
- Java aur C++: `after` sabse bada `long` ho sakta hai, isliye `after + 1` shayad usme na aaye.
