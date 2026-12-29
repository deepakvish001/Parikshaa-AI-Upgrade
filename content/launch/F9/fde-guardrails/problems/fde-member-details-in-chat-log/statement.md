A health insurance company keeps every chat with its members in a log. Forty people of an outside team read that log to improve the answers. Last week a member got a call from a stranger who knew her policy question. Her phone number had stood in the log.

From now on every message is cleaned **before** it is stored. **Write `hide_details(text)`**, which returns the text with three kinds of details hidden. Everything else stays exactly as it is.

1. **Email.** One or more of the letters `A-Z`, `a-z`, digits and `.` `_` `+` `-`, then `@`, then two or more parts joined by single dots; a part is made of letters, digits and `-`. It is as long as it can be. The whole email becomes `[email]`. Look for emails **first**: `9876543210@post.in` is one email, not a phone.
2. **Phone.** Ten digits, the first one `6`, `7`, `8` or `9`. There may be one space or one `-` after the fifth digit. In front there may be `+91`, with or without one space or `-` after it; the `+91` is hidden with the number. **No digit** may stand directly before or directly after the whole thing: a claim number of 14 digits is not a phone. It becomes `[phone ..210]` with the last three digits, so that our own desk can still find the member.
3. **PAN** (the tax card's number). Five letters, four digits, one letter, small or capital, with **no letter and no digit** directly before or after. It becomes `[PAN]`.

Letters here are only the plain `A-Z` and `a-z`, digits only `0-9`. A payment ID such as `meera@okpay` has no dot after the `@`, so it is not an email.
