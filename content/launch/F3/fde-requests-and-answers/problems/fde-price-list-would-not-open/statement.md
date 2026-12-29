A property portal fetches a builder's price list every morning. The status is always `200`, but on some days the program stops with "not valid JSON", and that is all the portal's support can tell the builder. The builder answers: "Tell us **what** you got."

**Write `open_answer(body, length)`.** `body` is the text that arrived. `length` is the number of **bytes** that the builder's system announced for it in UTF-8, or `None` if it announced nothing. Go through these rules in order; the first that fits decides:

1. `length` is given and `body` has fewer bytes in UTF-8: `{"kind": "cut", "got": got, "of": length}`, where `got` is the number of bytes that came.
2. Now clean the body: if it begins with the byte order mark `\ufeff`, remove that one character; then remove white space at both ends. Nothing left: `{"kind": "empty"}`.
3. It begins with `<`: `{"kind": "page", "title": title}`. The title is the text between the first `<title>` and the next `</title>`, both in capital or small letters, with every run of white space made one space and none at the ends. If a mark is missing or the text is empty, the title is `None`.
4. It is valid JSON, and the value is an object or a list: `{"kind": "data", "data": value}`.
5. It is valid JSON, and the value is a **text**: an old gateway of the builder packs the answer a second time. Open that text as JSON once more. If this gives an object or a list, it is `data` as in rule 4.
6. Everything else, also a bare number or `null`: `{"kind": "broken", "start": start}`, where `start` is the first 30 characters of the cleaned body.
