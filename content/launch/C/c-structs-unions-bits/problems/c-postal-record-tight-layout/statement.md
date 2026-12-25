The post office stores one record for each parcel. A record has `n` members, written in an order. Each member has a type and a count (an array if the count is more than 1). On the office machine `char` is 1 byte, `short` 2, `int` 4 and `double` 8, and every type must start at a multiple of its own size.

Members are placed in order, each at the first free position that fits its type. The empty bytes skipped are **padding**. The record's size is then rounded up to a multiple of the largest type size among its members.

**Write two functions** for `Member m[]`, where `Member` has `name`, `align` (the type's size), `size` (`align` times count) and `offset`:

- `long long layout(Member m[], int n)` sets every `offset` and returns the record's size.
- `void arrange(Member m[], int n)` reorders the members: **larger type size first**; members with equal type size keep their written order.
