A buyer fills in "I want to see this flat" on the portal, and the portal hands the enquiry to the builder's sales system. The builder's manager is angry: 40 enquiries of last week never reached his team. The portal's log says `200` for all of them.

**Write `read_reply(status, body)`** for the reply to one enquiry. Return `{"saved": number}` with the builder's number for the enquiry, or `{"problem": text}`. Go through these rules in order; the first that fits decides:

1. `status` is not `200`: the problem is `HTTP 503`, with the real status. The body can be anything.
2. With `200` the body is always a JSON object. The builder refused the enquiry if its `success` is `false`, or the text `"false"` in capital or small letters, **or** if `errors` is a list with something in it. The problem is the `message` of every error, in order, joined with `"; "`. If there is no error in the list, or no list, it is `refused without a reason`.
3. `enquiry_id` is missing or `null`: the problem is `no enquiry number`.
4. Otherwise the enquiry is saved, with the number in `enquiry_id`. `0` is a number like any other.

`success` and `errors` can both be missing: the builder's older offices do not send them. `errors` can be `null` or an empty list on a good reply.
