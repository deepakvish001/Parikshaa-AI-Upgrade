Read the reply to one enquiry and say whether the builder saved it or what the problem was.

A property portal sends buyers' enquiries to the builder's sales system. Many of last week's never reached the builder's team, yet the portal's log says `200` for all of them.

**Write `read_reply(status, body)`.** Return `{"saved": number}` with the builder's number for the enquiry, or `{"problem": text}`. Go through these rules in order; the first that fits decides:

1. `status` is not `200`: the problem is `HTTP 503`, with the real status. The body can be anything.
2. With `200` the body is always a JSON object. The builder refused the enquiry if `success` is `false`, or the text `"false"` in capital or small letters, **or** if `errors` is a list with something in it. The problem is the `message` of every error, in order, joined with `"; "`. With no error in the list, or no list, it is `refused without a reason`.
3. `enquiry_id` is missing or `null`: the problem is `no enquiry number`.
4. Otherwise it is saved, with the number in `enquiry_id`. `0` is a number like any other.

`success` and `errors` can both be missing: older offices do not send them. On a good reply `errors` can also be `null` or an empty list.
